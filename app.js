/* Editable copy. Add rooms or questions here; order is fixed until a later shuffle.
   Random chooses any room except Whole House. */

const copy = {
  title: "ClutterCorner",
  intro: "Grab a box or bag and don't look back.",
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
  questions: [
    "Is there any trash?",
    "Is there anything you don't like?",
    "Is there anything broken?",
    "Is there anything that doesn't fit in?",
    "Do I have to clean around it?",
    "Is there anything that doesn't fit?",
    "Is there anything you haven't touched in over one month?",
    "Is there anything you haven't touched in over one year?",
    "Is there anything cheap, or with little value?",
    "Are there any duplicate items?",
    "Is there anything a friend or family member would love?",
    "Is anything in the way of something else?",
  ],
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
  tally: (count) => `Decluttered: ${count}`,
  progress: (index, total) => `${index} of ${total}`,
};

const STORAGE_KEY = "cluttercorner.log";

const state = {
  view: "rooms",
  room: null,
  viaRandom: false,
  questionIndex: 0,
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
  }[state.view];
  screen.replaceChildren(view());
  const focus = screen.querySelector("[data-focus]");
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
    el("h1", { tabindex: "-1", "data-focus": true, text: copy.intro }),
    el("p", { className: "tally", text: copy.tally(state.entries.length) }),
    el("ul", { className: "room-grid" }, roomButtons),
    logBlock(),
  ]);
}

function renderQuestion() {
  const total = copy.questions.length;
  const index = state.questionIndex + 1;
  return el("section", { className: "view view-question" }, [
    el("p", { className: "eyebrow", text: copy.progress(index, total) }),
    el("p", { className: "room-name", text: state.room }),
    state.viaRandom ? el("p", { className: "note", text: copy.chosenAtRandom }) : null,
    el("div", { className: "prompt-block" }, el("h1", {
      className: "prompt",
      tabindex: "-1",
      "data-focus": true,
      text: copy.questions[state.questionIndex],
    })),
    el("div", { className: "actions" }, [
      el("button", { type: "button", className: "btn btn-quiet", text: copy.back, onclick: previousQuestion }),
      el("button", { type: "button", className: "btn btn-quiet", text: copy.declutter, onclick: openFate }),
      el("button", { type: "button", className: "btn btn-primary", text: copy.next, onclick: nextQuestion }),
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
  state.questionIndex = 0;
  state.fate = null;
  state.view = "question";
  render();
}

function nextQuestion() {
  if (state.questionIndex >= copy.questions.length - 1) {
    openFate();
    return;
  }
  state.questionIndex += 1;
  render();
}

function previousQuestion() {
  if (state.questionIndex === 0) {
    state.room = null;
    state.viaRandom = false;
    state.fate = null;
    state.view = "rooms";
    render();
    return;
  }
  state.questionIndex -= 1;
  render();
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
  state.draftName = "";
  state.nameError = false;
  state.view = "log";
  render();
}

function keepLooking() {
  state.fate = null;
  state.draftName = "";
  state.nameError = false;
  state.view = "question";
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
  state.nameError = false;
  persist();
  state.view = "saved";
  render();
}

function stayInRoom() {
  state.questionIndex = 0;
  state.fate = null;
  state.view = "question";
  render();
}

function changeRooms() {
  state.room = null;
  state.viaRandom = false;
  state.questionIndex = 0;
  state.fate = null;
  state.view = "rooms";
  render();
}

render();
