/* Editable copy. Rooms and interface strings live here.
   Questions and the category graph live in questions.js.
   Random chooses any room except Whole House. */

const copy = {
  title: "ClutterCorner",
  tagline: "Grab a box. Grab a bag. Just don't look back.",
  start: "Select a starting point.",
  wholeHouse: "Whole House",
  random: "Random",
  chosenAtRandom: "Chosen at random",
  rooms: [
    "Whole House",
    "Living Area",
    "Kitchen",
    "Bathroom",
    "Bedroom",
    "Dining",
    "Laundry",
    "Closet",
    "Yard",
    "Garage",
    "Shed",
  ],
  answers: ["Yes", "No", "Unsure"],
  presets: [
    "Trash",
    "Trinket",
    "Furniture",
    "Toy",
    "Decoration",
    "Clothes",
    "Books",
    "Papers",
    "Dishes",
    "Tools",
    "Electronics",
    "Cables",
    "Containers",
    "Linens",
    "Sports gear",
  ],
  endSessionTitle: "This ends the session.",
  nameTheItem: "Name the item.",
  customLabel: "Custom name",
  customPlaceholder: "Or type a name",
  useName: "Use this name",
  roundDone: "This round is done.",
  back: "Back",
  next: "Next",
  declutter: "Declutter",
  fatePrompt: "This clutter is for",
  fates: [
    "Garbage",
    "The Secondhand Store",
    "A Friend",
    "To be sold",
    "Other",
  ],
  skip: "Skip",
  keepLooking: "Keep looking",
  itemLabel: "Item name",
  itemPlaceholder: "What did you remove?",
  save: "Save",
  nameError: "Name the item to save it.",
  saved: "Saved",
  noFate: "No fate",
  stay: "Stay in room",
  change: "Change rooms",
  logged: "Logged",
  settings: "Settings",
  clearSession: "Clear session",
  clearWarningTitle: "Clear this session?",
  clearWarning: "This deletes the declutter log and the count.",
  cancel: "Cancel",
  tally: (count) => `Clutter Count: ${count}`,
  progress: (index, total) => `${index} of ${total}`,
};

const STORAGE_KEY = "cluttercorner.log";

const state = {
  view: "rooms",
  room: null,
  viaRandom: false,
  session: null,
  decluttered: false,
  declutterOpen: false,
  returnView: "question",
  customDraft: "",
  fate: null,
  draftName: "",
  nameError: false,
  lastSaved: null,
  entries: loadEntries(),
};

const screen = document.querySelector("#screen");

function loadEntries() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isEntry);
  } catch {
    return [];
  }
}

function isEntry(entry) {
  return Boolean(
    entry &&
      typeof entry.name === "string" &&
      typeof entry.room === "string" &&
      typeof entry.time === "string" &&
      (entry.fate === null || typeof entry.fate === "string")
  );
}

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.entries));
  } catch {
    /* The session still works if storage is blocked. */
  }
}

function el(tag, props = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (value == null || value === false) continue;
    if (key === "className") node.className = value;
    else if (key === "text") node.textContent = String(value);
    else if (key.startsWith("on") && typeof value === "function") {
      node.addEventListener(key.slice(2).toLowerCase(), value);
    } else node.setAttribute(key, value === true ? "" : String(value));
  }
  for (const child of [].concat(children)) {
    if (child == null || child === false) continue;
    node.append(child.nodeType ? child : document.createTextNode(String(child)));
  }
  return node;
}

function render() {
  const view = {
    rooms: renderRooms,
    question: renderQuestion,
    fate: renderFate,
    log: renderLog,
    saved: renderSaved,
    ended: renderEnded,
  }[state.view];
  const nodes = [view()];
  if (state.declutterOpen) nodes.push(renderDeclutterModal());
  screen.replaceChildren(...nodes);
  document.querySelector(".top").classList.toggle("is-home", state.view === "rooms");
  document.querySelector("#brand").hidden = state.view === "rooms";
  const focus = state.declutterOpen
    ? screen.querySelector(".modal [data-focus]")
    : screen.querySelector("[data-focus]");
  if (focus) focus.focus({ preventScroll: true });
}

function renderRooms() {
  const roomButtons = copy.rooms.concat(copy.random).map((room) =>
    el("li", {}, el("button", {
      type: "button",
      className: "room-btn",
      text: room,
      onclick: () => chooseRoom(room),
    }))
  );

  return el("section", { className: "view view-rooms" }, [
    el("h1", { className: "home-title", tabindex: "-1", "data-focus": true, text: copy.title }),
    el("p", { className: "tagline", text: copy.tagline }),
    el("p", { className: "tally", text: copy.tally(state.entries.length) }),
    el("p", { className: "start", text: copy.start }),
    el("ul", { className: "room-grid" }, roomButtons),
    logBlock(),
  ]);
}

function renderQuestion() {
  const session = state.session;
  const question = session.questions[session.index];
  const chosen = session.answers[session.index];
  const terminal = question.category === clutterBank.END_CATEGORY;
  const answerButtons = copy.answers.map((answer) =>
    el("button", {
      type: "button",
      className: chosen === answer ? "btn btn-quiet is-selected" : "btn btn-quiet",
      text: answer,
      "aria-pressed": chosen === answer ? "true" : "false",
      onclick: () => recordAnswer(answer),
    })
  );
  return el("section", { className: "view view-question" }, [
    el("p", { className: "eyebrow", text: copy.progress(session.index + 1, clutterBank.SESSION_LIMIT) }),
    el("p", { className: "room-name", text: state.room }),
    state.viaRandom ? el("p", { className: "note", text: copy.chosenAtRandom }) : null,
    el("p", { className: "category", text: question.category }),
    el("div", { className: "prompt-block" }, el("h1", {
      className: "prompt",
      tabindex: "-1",
      "data-focus": true,
      text: question.question,
    })),
    el("div", { className: "action-stack" }, [
      el("div", { className: "actions answer-row" }, answerButtons),
      el("div", { className: "actions" }, [
        el("button", { type: "button", className: "btn btn-quiet", text: copy.back, onclick: previousQuestion }),
        el("button", { type: "button", className: "btn btn-quiet", text: copy.declutter, onclick: openDeclutter }),
        el("button", {
          type: "button",
          className: "btn btn-primary",
          text: copy.next,
          "aria-disabled": !chosen && !terminal ? "true" : "false",
          onclick: nextQuestion,
        }),
      ]),
    ]),
  ]);
}

function renderEnded() {
  return el("section", { className: "view view-ended" }, [
    el("h1", { tabindex: "-1", "data-focus": true, text: copy.roundDone }),
    el("p", { className: "room-name", text: state.room }),
    el("p", { className: "tally", text: copy.tally(state.entries.length) }),
    el("div", { className: "actions" }, [
      state.decluttered ? null : el("button", { type: "button", className: "btn btn-quiet", text: copy.declutter, onclick: openDeclutter }),
      el("button", { type: "button", className: "btn btn-primary", text: copy.stay, onclick: stayInRoom }),
      el("button", { type: "button", className: "btn btn-quiet", text: copy.change, onclick: changeRooms }),
    ]),
    logBlock(),
  ]);
}

function renderDeclutterModal() {
  const presets = copy.presets.map((preset) =>
    el("li", {}, el("button", {
      type: "button",
      className: "preset",
      text: preset,
      onclick: () => choosePreset(preset),
    }))
  );
  return el("div", { className: "modal-backdrop", onclick: backdropClose }, [
    el("div", {
      className: "modal",
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": "declutter-title",
    }, [
      el("h2", { id: "declutter-title", className: "warning-title", tabindex: "-1", "data-focus": true, text: copy.endSessionTitle }),
      el("p", { className: "modal-lead", text: copy.nameTheItem }),
      el("ul", { className: "preset-grid" }, presets),
      el("form", { onsubmit: submitCustom }, [
        el("label", { for: "custom-name", text: copy.customLabel }),
        el("input", {
          id: "custom-name",
          name: "custom",
          type: "text",
          maxlength: "120",
          autocomplete: "off",
          enterkeyhint: "done",
          placeholder: copy.customPlaceholder,
          value: state.customDraft,
          "aria-invalid": state.nameError ? "true" : "false",
        }),
        el("p", {
          className: "error",
          role: state.nameError ? "alert" : false,
          text: state.nameError ? copy.nameError : "",
        }),
        el("div", { className: "warning-actions" }, [
          el("button", { type: "submit", className: "btn btn-primary", text: copy.useName }),
          el("button", { type: "button", className: "btn btn-quiet", text: copy.cancel, onclick: cancelDeclutter }),
        ]),
      ]),
    ]),
  ]);
}

function renderFate() {
  const options = copy.fates.map((fate) =>
    el("li", {}, el("button", {
      type: "button",
      className: "choice",
      text: fate,
      onclick: () => chooseFate(fate),
    }))
  );
  return el("section", { className: "view view-fate" }, [
    el("p", { className: "room-name", text: state.room }),
    el("h1", { tabindex: "-1", "data-focus": true, text: copy.fatePrompt }),
    el("ul", { className: "choices" }, options),
    el("div", { className: "actions" }, [
      el("button", { type: "button", className: "btn btn-quiet", text: copy.skip, onclick: skipFate }),
      el("button", { type: "button", className: "btn btn-quiet", text: copy.keepLooking, onclick: keepLooking }),
    ]),
  ]);
}

function renderLog() {
  const fate = state.fate || copy.noFate;
  return el("section", { className: "view view-log" }, [
    el("h1", { id: "item-heading", tabindex: "-1", text: copy.itemLabel }),
    el("p", { className: "context", text: `${state.room} · ${fate}` }),
    el("form", { onsubmit: saveItem }, [
      el("input", {
        id: "item-name",
        name: "item",
        type: "text",
        maxlength: "120",
        autocomplete: "off",
        enterkeyhint: "done",
        placeholder: copy.itemPlaceholder,
        value: state.draftName,
        "aria-labelledby": "item-heading",
        "aria-invalid": state.nameError ? "true" : "false",
        "data-focus": true,
      }),
      el("p", {
        className: "error",
        role: state.nameError ? "alert" : false,
        text: state.nameError ? copy.nameError : "",
      }),
      el("div", { className: "actions" }, [
        el("button", { type: "submit", className: "btn btn-primary", text: copy.save }),
        el("button", { type: "button", className: "btn btn-quiet", text: copy.keepLooking, onclick: keepLooking }),
      ]),
    ]),
  ]);
}

function renderSaved() {
  const saved = state.lastSaved;
  return el("section", { className: "view view-saved" }, [
    el("h1", { tabindex: "-1", "data-focus": true, text: copy.saved }),
    el("p", { className: "tally", text: copy.tally(state.entries.length) }),
    saved ? el("p", { className: "saved-line", text: `${saved.name} is logged.` }) : null,
    el("div", { className: "actions" }, [
      el("button", { type: "button", className: "btn btn-primary", text: copy.stay, onclick: stayInRoom }),
      el("button", { type: "button", className: "btn btn-quiet", text: copy.change, onclick: changeRooms }),
    ]),
    logBlock(),
  ]);
}

function logBlock() {
  if (state.entries.length === 0) return null;
  const items = state.entries.map((entry) =>
    el("li", {}, [
      el("p", { className: "log-name", text: entry.name }),
      el("p", { className: "log-meta", text: metaLine(entry) }),
    ])
  );
  return el("div", {}, [
    el("h2", { className: "log-heading", text: copy.logged }),
    el("ul", { className: "log" }, items),
  ]);
}

function metaLine(entry) {
  const when = formatWhen(entry.time);
  return [entry.room, entry.fate || copy.noFate, when].filter(Boolean).join(" · ");
}

function formatWhen(iso) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function chooseRoom(room) {
  if (room === copy.random) {
    const pool = copy.rooms.filter((name) => name !== copy.wholeHouse);
    state.room = pool[Math.floor(Math.random() * pool.length)];
    state.viaRandom = true;
  } else {
    state.room = room;
    state.viaRandom = false;
  }
  beginQuestions();
}

function beginQuestions() {
  state.session = clutterBank.startQuestions(Math.random);
  state.decluttered = false;
  state.declutterOpen = false;
  state.fate = null;
  state.draftName = "";
  state.customDraft = "";
  state.nameError = false;
  state.view = "question";
  render();
}

function recordAnswer(answer) {
  const result = clutterBank.advanceSession(state.session, answer, Math.random);
  state.session = result.session;
  if (result.ended) endSession();
  else render();
}

function nextQuestion() {
  const session = state.session;
  if (!session) return;
  const question = session.questions[session.index];
  const answer = session.answers[session.index];
  if (!answer) {
    if (question.category === clutterBank.END_CATEGORY) endSession();
    return;
  }
  if (session.index < session.questions.length - 1) {
    session.index += 1;
    render();
  }
}

function previousQuestion() {
  const session = state.session;
  if (!session || session.index === 0) {
    state.session = null;
    state.room = null;
    state.viaRandom = false;
    state.fate = null;
    state.declutterOpen = false;
    state.view = "rooms";
    render();
    return;
  }
  session.index -= 1;
  render();
}

function endSession() {
  state.declutterOpen = false;
  state.view = "ended";
  render();
}

function openDeclutter() {
  state.returnView = state.view;
  state.declutterOpen = true;
  state.customDraft = "";
  state.nameError = false;
  render();
}

function cancelDeclutter() {
  state.declutterOpen = false;
  state.nameError = false;
  state.customDraft = "";
  render();
}

function backdropClose(event) {
  if (event.target === event.currentTarget) cancelDeclutter();
}

function choosePreset(name) {
  state.draftName = name;
  state.customDraft = "";
  state.nameError = false;
  state.declutterOpen = false;
  openFate();
}

function submitCustom(event) {
  event.preventDefault();
  const raw = String(new FormData(event.target).get("custom") || "");
  state.customDraft = raw;
  const name = raw.trim();
  if (!name) {
    state.nameError = true;
    render();
    return;
  }
  state.draftName = name;
  state.nameError = false;
  state.declutterOpen = false;
  openFate();
}

function openFate() {
  state.fate = null;
  state.view = "fate";
  render();
}

function chooseFate(fate) {
  state.fate = fate;
  openLog();
}

function skipFate() {
  state.fate = null;
  openLog();
}

function openLog() {
  state.nameError = false;
  state.view = "log";
  render();
}

function keepLooking() {
  state.fate = null;
  state.draftName = "";
  state.customDraft = "";
  state.nameError = false;
  state.declutterOpen = false;
  state.view = state.returnView === "ended" ? "ended" : "question";
  render();
}

function saveItem(event) {
  event.preventDefault();
  const raw = String(new FormData(event.target).get("item") || "");
  const name = raw.trim();
  state.draftName = raw;
  if (!name) {
    state.nameError = true;
    render();
    return;
  }
  const entry = {
    name,
    room: state.room,
    fate: state.fate,
    time: new Date().toISOString(),
  };
  state.entries.unshift(entry);
  state.lastSaved = entry;
  state.draftName = "";
  state.customDraft = "";
  state.nameError = false;
  state.decluttered = true;
  persist();
  state.view = "saved";
  render();
}

function stayInRoom() {
  state.fate = null;
  beginQuestions();
}

function changeRooms() {
  state.room = null;
  state.viaRandom = false;
  state.session = null;
  state.decluttered = false;
  state.fate = null;
  state.declutterOpen = false;
  state.view = "rooms";
  render();
}

/* Settings icon from Lucide (lucide-static 0.562.0), ISC.
   Copyright (c) Lucide Contributors. Feather portions copyright Cole Bemis. */
function settingsIcon() {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("width", "22");
  svg.setAttribute("height", "22");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute(
    "d",
    "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"
  );
  const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  circle.setAttribute("cx", "12");
  circle.setAttribute("cy", "12");
  circle.setAttribute("r", "3");
  svg.append(path, circle);
  return svg;
}

function mountSettings() {
  const gear = el("button", {
    type: "button",
    className: "gear",
    "aria-label": copy.settings,
    "aria-haspopup": "dialog",
    "aria-expanded": "false",
    "aria-controls": "settings",
    onclick: toggleSettings,
  }, settingsIcon());

  const panel = el("div", {
    id: "settings",
    className: "settings",
    role: "dialog",
    "aria-labelledby": "settings-title",
    hidden: true,
  }, [
    el("div", { id: "settings-menu" }, [
      el("p", { id: "settings-title", className: "settings-title", text: copy.settings }),
      el("button", {
        type: "button",
        className: "settings-option",
        text: copy.clearSession,
        onclick: openClearWarning,
      }),
    ]),
    el("div", { id: "clear-warning", hidden: true }, [
      el("h2", { id: "clear-warning-title", className: "warning-title", text: copy.clearWarningTitle }),
      el("p", { id: "clear-warning-body", className: "warning-body", text: copy.clearWarning }),
      el("div", { className: "warning-actions" }, [
        el("button", { type: "button", className: "btn btn-danger", text: copy.clearSession, onclick: confirmClear }),
        el("button", { type: "button", id: "clear-cancel", className: "btn btn-quiet", text: copy.cancel, onclick: closeClearWarning }),
      ]),
    ]),
  ]);

  document.body.append(gear, panel);

  document.addEventListener("click", (event) => {
    if (panel.hidden) return;
    if (event.target.closest("#settings, .gear")) return;
    closeSettings();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || panel.hidden) return;
    if (!document.querySelector("#clear-warning").hidden) {
      closeClearWarning();
      panel.querySelector(".settings-option").focus();
      return;
    }
    closeSettings();
  });
}

function toggleSettings() {
  const panel = document.querySelector("#settings");
  if (panel.hidden) {
    closeClearWarning();
    panel.hidden = false;
    document.querySelector(".gear").setAttribute("aria-expanded", "true");
    panel.querySelector(".settings-option").focus();
    return;
  }
  closeSettings();
}

function closeSettings() {
  const panel = document.querySelector("#settings");
  panel.hidden = true;
  closeClearWarning();
  document.querySelector(".gear").setAttribute("aria-expanded", "false");
}

function openClearWarning() {
  document.querySelector("#settings-menu").hidden = true;
  document.querySelector("#clear-warning").hidden = false;
  const panel = document.querySelector("#settings");
  panel.setAttribute("aria-labelledby", "clear-warning-title");
  panel.setAttribute("aria-describedby", "clear-warning-body");
  document.querySelector("#clear-cancel").focus();
}

function closeClearWarning() {
  document.querySelector("#clear-warning").hidden = true;
  document.querySelector("#settings-menu").hidden = false;
  const panel = document.querySelector("#settings");
  panel.setAttribute("aria-labelledby", "settings-title");
  panel.removeAttribute("aria-describedby");
}

function confirmClear() {
  state.entries = [];
  state.lastSaved = null;
  state.room = null;
  state.viaRandom = false;
  state.session = null;
  state.decluttered = false;
  state.declutterOpen = false;
  state.fate = null;
  state.draftName = "";
  state.customDraft = "";
  state.nameError = false;
  state.view = "rooms";
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* The in-memory session is still cleared. */
  }
  closeSettings();
  render();
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && state.declutterOpen) cancelDeclutter();
});

mountSettings();
render();
