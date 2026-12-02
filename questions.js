/* Question bank shipped with the page. Loaded by index.html before app.js.
   Built from the survey CSV. Category names and column E mappings are unchanged. */
window.clutterBank = (function () {
  const questionBank = [
  {
    "id": "Q001",
    "category": "Basic condition & desirability",
    "question": "Is there any trash?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q002",
    "category": "Basic condition & desirability",
    "question": "Is anything broken?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q003",
    "category": "Basic condition & desirability",
    "question": "Is there anything I don't like?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q004",
    "category": "Basic condition & desirability",
    "question": "Is there anything that doesn't fit in?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q005",
    "category": "Basic condition & desirability",
    "question": "Is there anything that doesn't fit?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q006",
    "category": "Basic condition & desirability",
    "question": "Is there anything cheap, or with little value?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q007",
    "category": "Basic condition & desirability",
    "question": "Are there any duplicate items?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q008",
    "category": "Basic condition & desirability",
    "question": "Is anything in the way of something else?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q009",
    "category": "Basic condition & desirability",
    "question": "Is anything deteriorating while sitting unused?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q010",
    "category": "Purpose & actual usefulness",
    "question": "Do I know exactly why I own this?",
    "responses": {
      "Yes": "Keep it",
      "No": "Unsure",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q011",
    "category": "Purpose & actual usefulness",
    "question": "Would I buy this item again today?",
    "responses": {
      "Yes": "Keep it",
      "No": "Let go",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q012",
    "category": "Purpose & actual usefulness",
    "question": "Does this item serve a purpose in my current life?",
    "responses": {
      "Yes": "Keep it",
      "No": "Let go",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q013",
    "category": "Purpose & actual usefulness",
    "question": "Does this item make my life better in some tangible way?",
    "responses": {
      "Yes": "Keep it",
      "No": "Let go",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q014",
    "category": "Purpose & actual usefulness",
    "question": "Am I keeping this simply because I own it?",
    "responses": {
      "Yes": "Unsure",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q015",
    "category": "Purpose & actual usefulness",
    "question": "Would I notice if this item disappeared?",
    "responses": {
      "Yes": "Keep it",
      "No": "Let go",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q016",
    "category": "Purpose & actual usefulness",
    "question": "Does this item support a hobby or interest I actively pursue?",
    "responses": {
      "Yes": "Keep it",
      "No": "Let go",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q017",
    "category": "Purpose & actual usefulness",
    "question": "Am I keeping this for a version of myself that no longer exists?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q018",
    "category": "Purpose & actual usefulness",
    "question": "Does this item align with the way I actually live?",
    "responses": {
      "Yes": "Keep it",
      "No": "Unsure",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q019",
    "category": "Purpose & actual usefulness",
    "question": "Could I comfortably live without this item?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q020",
    "category": "Purpose & actual usefulness",
    "question": "If I didn't already own this, would I intentionally bring it into my home?",
    "responses": {
      "Yes": "Keep it",
      "No": "Let go",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q021",
    "category": "Purpose & actual usefulness",
    "question": "If I saw this item in a store today, would I want it?",
    "responses": {
      "Yes": "Keep it",
      "No": "Let go",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q022",
    "category": "Usage & realistic future need",
    "question": "Is there anything I haven't touched in over one month?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q023",
    "category": "Usage & realistic future need",
    "question": "Is there anything I haven't touched in over one year?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q024",
    "category": "Usage & realistic future need",
    "question": "Am I realistically going to use this again?",
    "responses": {
      "Yes": "Unsure",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q025",
    "category": "Usage & realistic future need",
    "question": "Am I keeping this because I might need it someday?",
    "responses": {
      "Yes": "Unsure",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q026",
    "category": "Usage & realistic future need",
    "question": "Have I made a concrete plan to use this item?",
    "responses": {
      "Yes": "Keep it",
      "No": "Let go",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q027",
    "category": "Usage & realistic future need",
    "question": "Have I been putting off using this item?",
    "responses": {
      "Yes": "Unsure",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q028",
    "category": "Usage & realistic future need",
    "question": "Is there a more convenient alternative that I always use instead?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q029",
    "category": "Usage & realistic future need",
    "question": "Am I keeping this for an unlikely or hypothetical situation?",
    "responses": {
      "Yes": "Unsure",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q030",
    "category": "Usage & realistic future need",
    "question": "Is this item waiting for a project I will probably never complete?",
    "responses": {
      "Yes": "Unsure",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q031",
    "category": "Usage & realistic future need",
    "question": "Am I keeping this because I used to use it frequently?",
    "responses": {
      "Yes": "Unsure",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q032",
    "category": "Usage & realistic future need",
    "question": "Would I replace this if it were lost or damaged?",
    "responses": {
      "Yes": "Keep it",
      "No": "Let go",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q033",
    "category": "Usage & realistic future need",
    "question": "Is there a specific occasion or date when I expect to use this?",
    "responses": {
      "Yes": "Keep it",
      "No": "Let go",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q034",
    "category": "Usage & realistic future need",
    "question": "Is the possibility of needing this more important than the space it occupies?",
    "responses": {
      "Yes": "Unsure",
      "No": "Let go",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q035",
    "category": "Space, storage & accessibility",
    "question": "Is this item worth the space it occupies?",
    "responses": {
      "Yes": "Keep it",
      "No": "Let go",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q036",
    "category": "Space, storage & accessibility",
    "question": "Does this item create unnecessary visual noise?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q037",
    "category": "Space, storage & accessibility",
    "question": "Does this item make the room feel more crowded?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q038",
    "category": "Space, storage & accessibility",
    "question": "Does this item make it harder to find or access things I actually use?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q039",
    "category": "Space, storage & accessibility",
    "question": "Am I storing this because I don't know what else to do with it?",
    "responses": {
      "Yes": "Unsure",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q040",
    "category": "Space, storage & accessibility",
    "question": "Does this item have a designated place to live?",
    "responses": {
      "Yes": "Keep it",
      "No": "Unsure",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q041",
    "category": "Space, storage & accessibility",
    "question": "Is this item taking up space that could be used for something more important?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q042",
    "category": "Space, storage & accessibility",
    "question": "Do I have to move this item to accomplish ordinary household tasks?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q043",
    "category": "Space, storage & accessibility",
    "question": "Does this item regularly end up somewhere other than its designated place?",
    "responses": {
      "Yes": "Unsure",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q044",
    "category": "Space, storage & accessibility",
    "question": "Have I created an organizational system just to accommodate too much of this item?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q045",
    "category": "Space, storage & accessibility",
    "question": "Is this item difficult to store properly?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q046",
    "category": "Space, storage & accessibility",
    "question": "Does this item belong in another room, another home, or nowhere at all?",
    "responses": {
      "Yes": "Unsure",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q047",
    "category": "Space, storage & accessibility",
    "question": "Do I have to clean around it?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q048",
    "category": "Maintenance, upkeep & household burden",
    "question": "Does this item require maintenance, upkeep, or special storage?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q049",
    "category": "Maintenance, upkeep & household burden",
    "question": "Does the effort required to keep this item outweigh its usefulness?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q050",
    "category": "Maintenance, upkeep & household burden",
    "question": "Does owning this item create more mental work than it is worth?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q051",
    "category": "Maintenance, upkeep & household burden",
    "question": "Does this item make the home harder to clean, ventilate, or maintain?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q052",
    "category": "Maintenance, upkeep & household burden",
    "question": "Does this item attract dust, pests, mold, or other unwanted conditions?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q053",
    "category": "Maintenance, upkeep & household burden",
    "question": "Is this item costing me money to insure, store, maintain, or protect?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q054",
    "category": "Maintenance, upkeep & household burden",
    "question": "Am I spending money maintaining or repairing something that would be cheaper to replace?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q055",
    "category": "Maintenance, upkeep & household burden",
    "question": "Would I feel relieved if I no longer had to store or maintain this?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q056",
    "category": "Emotional attachment, guilt & obligation",
    "question": "Am I keeping this because someone gave it to me?",
    "responses": {
      "Yes": "Unsure",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q057",
    "category": "Emotional attachment, guilt & obligation",
    "question": "Am I keeping this out of guilt?",
    "responses": {
      "Yes": "Unsure",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q058",
    "category": "Emotional attachment, guilt & obligation",
    "question": "Am I keeping this because it belonged to someone else?",
    "responses": {
      "Yes": "Unsure",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q059",
    "category": "Emotional attachment, guilt & obligation",
    "question": "Am I confusing the sentimental value of a memory with the value of this object?",
    "responses": {
      "Yes": "Unsure",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q060",
    "category": "Emotional attachment, guilt & obligation",
    "question": "Would getting rid of this make me feel like I am disappointing someone?",
    "responses": {
      "Yes": "Unsure",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q061",
    "category": "Emotional attachment, guilt & obligation",
    "question": "Am I keeping this because it was expensive?",
    "responses": {
      "Yes": "Unsure",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q062",
    "category": "Emotional attachment, guilt & obligation",
    "question": "Am I holding onto this because I feel guilty about wasting money?",
    "responses": {
      "Yes": "Unsure",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q063",
    "category": "Emotional attachment, guilt & obligation",
    "question": "Am I keeping this because I feel obligated to preserve it?",
    "responses": {
      "Yes": "Unsure",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q064",
    "category": "Emotional attachment, guilt & obligation",
    "question": "Am I keeping this because I might regret getting rid of it?",
    "responses": {
      "Yes": "Unsure",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q065",
    "category": "Emotional attachment, guilt & obligation",
    "question": "Would I feel happier with this item gone?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q066",
    "category": "Identity, aspirations & past selves",
    "question": "Am I keeping this for a version of myself that no longer exists?",
    "responses": {
      "Yes": "Unsure",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q067",
    "category": "Identity, aspirations & past selves",
    "question": "Am I keeping this because I want to become the kind of person who uses it?",
    "responses": {
      "Yes": "Unsure",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q068",
    "category": "Identity, aspirations & past selves",
    "question": "Does this item reflect who I actually am, rather than who I wish I were?",
    "responses": {
      "Yes": "Keep it",
      "No": "Unsure",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q069",
    "category": "Identity, aspirations & past selves",
    "question": "Am I keeping this to preserve an image of myself?",
    "responses": {
      "Yes": "Unsure",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q070",
    "category": "Identity, aspirations & past selves",
    "question": "Does this item represent an old interest, career, hobby, or lifestyle?",
    "responses": {
      "Yes": "Unsure",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q071",
    "category": "Identity, aspirations & past selves",
    "question": "Does this item represent an expectation that I have placed on myself?",
    "responses": {
      "Yes": "Unsure",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q072",
    "category": "Identity, aspirations & past selves",
    "question": "Am I holding onto this because letting it go feels like admitting something about myself?",
    "responses": {
      "Yes": "Unsure",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q073",
    "category": "Acquisition & accumulation habits",
    "question": "Did I acquire this item simply because it was free?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q074",
    "category": "Acquisition & accumulation habits",
    "question": "Did I buy this because it was on sale rather than because I needed it?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q075",
    "category": "Acquisition & accumulation habits",
    "question": "Have I accumulated more of this type of item than I could reasonably use?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q076",
    "category": "Acquisition & accumulation habits",
    "question": "Do I routinely acquire this type of item without getting rid of older ones?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q077",
    "category": "Acquisition & accumulation habits",
    "question": "Did I acquire this item impulsively?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q078",
    "category": "Alternatives to ownership",
    "question": "Could I borrow this item instead of owning it?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q079",
    "category": "Alternatives to ownership",
    "question": "Could I rent this item when I actually need it?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q080",
    "category": "Alternatives to ownership",
    "question": "Could I easily purchase or replace this item if I ever needed it?",
    "responses": {
      "Yes": "Keep it",
      "No": "Let go",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q081",
    "category": "Alternatives to ownership",
    "question": "Is this item readily available elsewhere if the need arises?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q082",
    "category": "Alternatives to ownership",
    "question": "Am I storing supplies that could be obtained quickly when needed?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q083",
    "category": "Financial value & sunk costs",
    "question": "Would selling this item be more valuable than continuing to own it?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q084",
    "category": "Financial value & sunk costs",
    "question": "Am I holding onto this because I believe it is worth more than it actually is?",
    "responses": {
      "Yes": "Unsure",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q085",
    "category": "Financial value & sunk costs",
    "question": "Would the money I could recover from this item be better used elsewhere?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q086",
    "category": "Financial value & sunk costs",
    "question": "Am I keeping this because I intend to sell it but haven't made the effort?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q087",
    "category": "Household relationships & ownership",
    "question": "Is this item taking up space that someone else in the household needs?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q088",
    "category": "Household relationships & ownership",
    "question": "Does anyone else in the household actually want or use this item?",
    "responses": {
      "Yes": "Keep it",
      "No": "Unsure",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q089",
    "category": "Household relationships & ownership",
    "question": "Am I keeping this because I don't want to have a difficult conversation with someone?",
    "responses": {
      "Yes": "Unsure",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q090",
    "category": "Household relationships & ownership",
    "question": "Am I storing someone else's belongings without their explicit agreement?",
    "responses": {
      "Yes": "Unsure",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q091",
    "category": "Household relationships & ownership",
    "question": "Does this item contribute to tension or disagreement in the household?",
    "responses": {
      "Yes": "Unsure",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q092",
    "category": "Household relationships & ownership",
    "question": "Could someone else make better use of this item?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q093",
    "category": "Household relationships & ownership",
    "question": "Is there anything a friend or family member would love?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q094",
    "category": "Household relationships & ownership",
    "question": "Am I keeping something that I should have returned to its proper owner?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q095",
    "category": "Mental burden & unfinished business",
    "question": "Does seeing this item remind me of something I need to do but keep postponing?",
    "responses": {
      "Yes": "Unsure",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q096",
    "category": "Mental burden & unfinished business",
    "question": "Does this item create a lingering sense of unfinished business?",
    "responses": {
      "Yes": "Unsure",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q097",
    "category": "Mental burden & unfinished business",
    "question": "Do I feel anxious, guilty, or overwhelmed when I look at this item?",
    "responses": {
      "Yes": "Unsure",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q098",
    "category": "Mental burden & unfinished business",
    "question": "Am I avoiding making a decision about this item?",
    "responses": {
      "Yes": "Unsure",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q099",
    "category": "Mental burden & unfinished business",
    "question": "Am I keeping this because I haven't decided what to do with it?",
    "responses": {
      "Yes": "Unsure",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q100",
    "category": "Mental burden & unfinished business",
    "question": "Have I repeatedly told myself I would do something with this item without following through?",
    "responses": {
      "Yes": "Unsure",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q101",
    "category": "Mental burden & unfinished business",
    "question": "Have I confused the intention to do something with actually doing it?",
    "responses": {
      "Yes": "Unsure",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q102",
    "category": "Mental burden & unfinished business",
    "question": "Am I waiting for the perfect opportunity to dispose of, donate, or sell this item?",
    "responses": {
      "Yes": "Unsure",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q103",
    "category": "Mental burden & unfinished business",
    "question": "Have I assigned a specific deadline for deciding what to do with this item?",
    "responses": {
      "Yes": "Unsure",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q104",
    "category": "Safety & environmental impact",
    "question": "Does this item create a tripping, fire, or other safety hazard?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q105",
    "category": "Safety & environmental impact",
    "question": "Is this item unnecessarily consuming electricity, water, or other resources?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q106",
    "category": "Lifestyle, priorities & opportunity cost",
    "question": "Is this item preventing me from using my home the way I want to?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q107",
    "category": "Lifestyle, priorities & opportunity cost",
    "question": "Would removing this item make my home more comfortable?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q108",
    "category": "Lifestyle, priorities & opportunity cost",
    "question": "Does this item interfere with the atmosphere I want my home to have?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q109",
    "category": "Lifestyle, priorities & opportunity cost",
    "question": "Am I sacrificing usable space for something that contributes very little to my life?",
    "responses": {
      "Yes": "Let go",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q110",
    "category": "Lifestyle, priorities & opportunity cost",
    "question": "Is keeping this item consistent with the priorities I have for my home?",
    "responses": {
      "Yes": "Keep it",
      "No": "Unsure",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q111",
    "category": "Lifestyle, priorities & opportunity cost",
    "question": "If I were moving tomorrow, would I take this with me?",
    "responses": {
      "Yes": "Keep it",
      "No": "Let go",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q112",
    "category": "Lifestyle, priorities & opportunity cost",
    "question": "Would I pay to have this item packed, transported, and unpacked?",
    "responses": {
      "Yes": "Keep it",
      "No": "Let go",
      "Unsure": "Unsure"
    }
  },
  {
    "id": "Q113",
    "category": "Lifestyle, priorities & opportunity cost",
    "question": "If I had to make a decision about this item in 30 seconds, what would I choose?",
    "responses": {
      "Yes": "Unsure",
      "No": "Keep it",
      "Unsure": "Unsure"
    }
  }
];

  const categoryFlow = {
  "Basic condition & desirability": {
    "Let go": "Acquisition & accumulation habits",
    "Unsure": "Purpose & actual usefulness",
    "Keep it": "Usage & realistic future need"
  },
  "Acquisition & accumulation habits": {
    "Let go": "Alternatives to ownership",
    "Unsure": "Financial value & sunk costs",
    "Keep it": "Purpose & actual usefulness"
  },
  "Purpose & actual usefulness": {
    "Let go": "Identity, aspirations & past selves",
    "Unsure": "Usage & realistic future need",
    "Keep it": "Space, storage & accessibility"
  },
  "Usage & realistic future need": {
    "Let go": "Alternatives to ownership",
    "Unsure": "Mental burden & unfinished business",
    "Keep it": "Space, storage & accessibility"
  },
  "Alternatives to ownership": {
    "Let go": "Financial value & sunk costs",
    "Unsure": "Usage & realistic future need",
    "Keep it": "Household relationships & ownership"
  },
  "Financial value & sunk costs": {
    "Let go": "Lifestyle, priorities & opportunity cost",
    "Unsure": "Household relationships & ownership",
    "Keep it": "Acquisition & accumulation habits"
  },
  "Space, storage & accessibility": {
    "Let go": "Lifestyle, priorities & opportunity cost",
    "Unsure": "Maintenance, upkeep & household burden",
    "Keep it": "Household relationships & ownership"
  },
  "Maintenance, upkeep & household burden": {
    "Let go": "Financial value & sunk costs",
    "Unsure": "Safety & environmental impact",
    "Keep it": "Lifestyle, priorities & opportunity cost"
  },
  "Household relationships & ownership": {
    "Let go": "Lifestyle, priorities & opportunity cost",
    "Unsure": "Emotional attachment, guilt & obligation",
    "Keep it": "Safety & environmental impact"
  },
  "Emotional attachment, guilt & obligation": {
    "Let go": "Mental burden & unfinished business",
    "Unsure": "Identity, aspirations & past selves",
    "Keep it": "Household relationships & ownership"
  },
  "Identity, aspirations & past selves": {
    "Let go": "Mental burden & unfinished business",
    "Unsure": "Emotional attachment, guilt & obligation",
    "Keep it": "Lifestyle, priorities & opportunity cost"
  },
  "Mental burden & unfinished business": {
    "Let go": "Lifestyle, priorities & opportunity cost",
    "Unsure": "Emotional attachment, guilt & obligation",
    "Keep it": "Identity, aspirations & past selves"
  },
  "Safety & environmental impact": {
    "Let go": "Lifestyle, priorities & opportunity cost",
    "Unsure": "Maintenance, upkeep & household burden",
    "Keep it": "Household relationships & ownership"
  }
};

  const BASIC_CATEGORY = "Basic condition & desirability";
  const END_CATEGORY = "Lifestyle, priorities & opportunity cost";
  const SESSION_LIMIT = 25;
  const BASIC_START = 3;

  function outcomeFor(question, answer) {
    return question.responses[answer];
  }

  function nextCategory(category, outcome) {
    const edges = categoryFlow[category];
    if (!edges) return null;
    return edges[outcome] || null;
  }

  function pickQuestion(category, usedIds, random) {
    const pool = questionBank.filter((question) => question.category === category && !usedIds.has(question.id));
    if (pool.length === 0) return null;
    return pool[Math.floor(random() * pool.length)];
  }

  function usedIds(questions) {
    return new Set(questions.map((question) => question.id));
  }

  function startQuestions(random) {
    const questions = [];
    const used = new Set();
    for (let i = 0; i < BASIC_START; i++) {
      const question = pickQuestion(BASIC_CATEGORY, used, random);
      if (!question) break;
      used.add(question.id);
      questions.push(question);
    }
    return {
      questions,
      answers: questions.map(() => null),
      index: 0,
    };
  }

  function fillOpening(questions, answers, random) {
    const used = usedIds(questions);
    while (questions.length < BASIC_START) {
      const question = pickQuestion(BASIC_CATEGORY, used, random);
      if (!question) break;
      used.add(question.id);
      questions.push(question);
      answers.push(null);
    }
  }

  function enterCategory(questions, answers, category, outcome, random, seen) {
    if (!category || seen.has(category) || questions.length >= SESSION_LIMIT) return { ended: true };
    const next = pickQuestion(category, usedIds(questions), random);
    if (next) {
      questions.push(next);
      answers.push(null);
      return { ended: false };
    }
    seen.add(category);
    const again = nextCategory(category, outcome);
    if (!again) return { ended: true };
    return enterCategory(questions, answers, again, outcome, random, seen);
  }

  function advanceSession(session, answer, random) {
    const index = session.index;
    const previous = session.answers[index];
    if (previous === answer && index < session.questions.length - 1) {
      return {
        ended: false,
        session: {
          questions: session.questions,
          answers: session.answers,
          index: index + 1,
        },
      };
    }

    const cut = previous !== null && previous !== answer;
    const questions = session.questions.slice(0, cut ? index + 1 : session.questions.length);
    const answers = session.answers.slice(0, cut ? index + 1 : session.answers.length);
    answers[index] = answer;
    const question = questions[index];

    if (index < BASIC_START - 1 && question.category === BASIC_CATEGORY) {
      if (questions.length <= index + 1) fillOpening(questions, answers, random);
      if (questions.length > index + 1) {
        return { ended: false, session: { questions, answers, index: index + 1 } };
      }
    }

    if (question.category === END_CATEGORY || questions.length >= SESSION_LIMIT) {
      return { ended: true, session: { questions, answers, index } };
    }

    const outcome = outcomeFor(question, answer);
    const entered = enterCategory(questions, answers, nextCategory(question.category, outcome), outcome, random, new Set());
    if (entered.ended) return { ended: true, session: { questions, answers, index } };
    return { ended: false, session: { questions, answers, index: questions.length - 1 } };
  }

  return {
    questionBank,
    categoryFlow,
    BASIC_CATEGORY,
    END_CATEGORY,
    SESSION_LIMIT,
    BASIC_START,
    outcomeFor,
    nextCategory,
    pickQuestion,
    startQuestions,
    advanceSession,
    enterCategory,
  };
})();
