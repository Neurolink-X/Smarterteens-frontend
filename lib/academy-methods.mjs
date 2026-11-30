import {hindiMethods} from "./academy-hindi.mjs";
import {scienceMethods} from "./academy-science.mjs";
const originalMethods=[
  {
    "id": "percent-swap",
    "group": "Math",
    "level": "foundation",
    "course": "math",
    "title": "Percent reversal",
    "concept": "Find x% of y by reversing x and y when easier.",
    "rule": "x × y / 100 is commutative.",
    "example": "18% of 50 = 50% of 18 = 9.",
    "limit": "Only swap the two operands; don't swap the base of a percentage change.",
    "question": "32% of 25?",
    "options": [
      "6",
      "8",
      "12"
    ],
    "answer": 1,
    "why": "25% of 32 = 8.",
    "task": "Try 16% of 75 and check using decimal multiplication."
  },
  {
    "id": "near-base",
    "group": "Math",
    "level": "extension",
    "course": "math",
    "title": "Fast multiplication near 100",
    "concept": "Use a nearby base to reduce mental work.",
    "rule": "(100−a)(100−b)=10000−100(a+b)+ab.",
    "example": "97 × 96 = 10000−700+12 = 9312.",
    "limit": "Keep place values; if the last product exceeds 99, carry normally.",
    "question": "98 × 94?",
    "options": [
      "9212",
      "9208",
      "9220"
    ],
    "answer": 0,
    "why": "10000−800+12 = 9212.",
    "task": "Try 103 × 107 by expanding around 100."
  },
  {
    "id": "square-five",
    "group": "Math",
    "level": "foundation",
    "course": "math",
    "title": "Square numbers ending in 5",
    "concept": "Square a whole number ending in 5 without long multiplication.",
    "rule": "(10n+5)²=100n(n+1)+25.",
    "example": "85² = 8×9×100+25 = 7225.",
    "limit": "Applies to whole numbers with last digit 5, not arbitrary squares.",
    "question": "65²?",
    "options": [
      "3625",
      "4225",
      "4525"
    ],
    "answer": 1,
    "why": "6×7×100+25 = 4225.",
    "task": "Derive the formula by expanding the square."
  },
  {
    "id": "difference-square",
    "group": "Math",
    "level": "extension",
    "course": "math",
    "title": "Difference of squares",
    "concept": "Multiply numbers equally spaced around a convenient midpoint.",
    "rule": "(a−b)(a+b)=a²−b².",
    "example": "48×52 = 50²−2² = 2496.",
    "limit": "Use the actual midpoint and equal offset.",
    "question": "39 × 41?",
    "options": [
      "1599",
      "1601",
      "1581"
    ],
    "answer": 0,
    "why": "40²−1² = 1599.",
    "task": "Compare with ordinary multiplication."
  },
  {
    "id": "successive-percent",
    "group": "Math",
    "level": "extension",
    "course": "money",
    "title": "Successive percentage changes",
    "concept": "Use multipliers instead of adding percentage changes.",
    "rule": "New value = original × (1+r₁) × (1+r₂).",
    "example": "₹100 rises 20% then falls 20%: 100×1.2×0.8=₹96.",
    "limit": "Percent changes use different bases.",
    "question": "₹500 with two successive 10% discounts?",
    "options": [
      "₹400",
      "₹405",
      "₹450"
    ],
    "answer": 1,
    "why": "500×0.9×0.9=405.",
    "task": "Find the single discount equivalent to 20% then 10%."
  },
  {
    "id": "ratio",
    "group": "Math",
    "level": "foundation",
    "course": "math",
    "title": "Ratio and proportional reasoning",
    "concept": "Find one share first, then multiply.",
    "rule": "For a:b, first share = total×a/(a+b).",
    "example": "Divide ₹840 in 3:4: one part ₹120, shares ₹360 and ₹480.",
    "limit": "Ratios compare quantities in consistent units.",
    "question": "Split 360 in 2:3. First share?",
    "options": [
      "120",
      "144",
      "180"
    ],
    "answer": 1,
    "why": "360×2/5=144.",
    "task": "Check both shares sum to the total."
  },
  {
    "id": "weighted",
    "group": "Math",
    "level": "extension",
    "course": "data",
    "title": "Weighted averages",
    "concept": "Account for unequal group sizes.",
    "rule": "Weighted mean = sum(value × weight)/sum(weights).",
    "example": "10 students average 60; 30 average 80: (600+2400)/40=75.",
    "limit": "Don't average group means unless groups have equal size.",
    "question": "5 scores average 40; 15 average 80. Combined?",
    "options": [
      "60",
      "70",
      "75"
    ],
    "answer": 1,
    "why": "(5×40+15×80)/20=70.",
    "task": "Create a counterexample to averaging averages."
  },
  {
    "id": "work-rate",
    "group": "Math",
    "level": "extension",
    "course": "math",
    "title": "Time and work",
    "concept": "Combine rates, not completion times.",
    "rule": "Total rate = 1/t₁+1/t₂ for independent constant rates.",
    "example": "A takes 6 hours, B takes 3: combined rate 1/6+1/3=1/2; time 2 hours.",
    "limit": "Assumes both work independently at constant rates.",
    "question": "A takes 4 hours, B 12. Together?",
    "options": [
      "3 hours",
      "8 hours",
      "16 hours"
    ],
    "answer": 0,
    "why": "1/4+1/12=1/3; 3 hours.",
    "task": "Explain when the constant-rate assumption fails."
  },
  {
    "id": "sequence",
    "group": "Reasoning",
    "level": "foundation",
    "course": "algorithms",
    "title": "Number patterns",
    "concept": "Compare differences and ratios before proposing a rule.",
    "rule": "Check the simplest consistent rule; finite sequences can fit multiple rules.",
    "example": "3, 7, 15, 31: multiply by 2, then add 1.",
    "limit": "Pattern answers depend on the assumed rule.",
    "question": "Using ×2+1, next after 31?",
    "options": [
      "47",
      "62",
      "63"
    ],
    "answer": 2,
    "why": "31×2+1=63.",
    "task": "Find a different rule that fits the first three terms."
  },
  {
    "id": "logic",
    "group": "Reasoning",
    "level": "foundation",
    "course": "communication",
    "title": "Deductive reasoning",
    "concept": "Separate what must follow from what merely seems plausible.",
    "rule": "All A are B; x is A; therefore x is B.",
    "example": "All squares are rectangles; this is a square; therefore it is a rectangle.",
    "limit": "The reverse implication need not hold.",
    "question": "All roses are plants. This is a plant. Must it be a rose?",
    "options": [
      "Yes",
      "No",
      "Only in summer"
    ],
    "answer": 1,
    "why": "Other plants exist, so the converse is invalid.",
    "task": "Write a valid inference and a counterexample to its converse."
  },
  {
    "id": "constraints",
    "group": "Reasoning",
    "level": "extension",
    "course": "algorithms",
    "title": "Constraint elimination",
    "concept": "Use a small table to eliminate impossible arrangements.",
    "rule": "Retain only candidates satisfying every stated constraint.",
    "example": "A is before B, C is after B: A,B,C.",
    "limit": "Do not add unstated assumptions.",
    "question": "P before Q; R before P. Order?",
    "options": [
      "P,Q,R",
      "R,P,Q",
      "Q,R,P"
    ],
    "answer": 1,
    "why": "R precedes P, which precedes Q.",
    "task": "List all orders when only P before Q is known."
  },
  {
    "id": "base-rate",
    "group": "Reasoning",
    "level": "extension",
    "course": "data",
    "title": "Evidence and base rates",
    "concept": "Use counts to understand conditional probability.",
    "rule": "Relevant count divided by the conditioned group size.",
    "example": "Of 100 samples, 10 have a property; a test flags 8 of those and 9 others. Of 17 flags, 8 are true.",
    "limit": "A high detection rate is not the probability that a flag is correct.",
    "question": "In that example, fraction of flags that are true?",
    "options": [
      "8/10",
      "8/17",
      "8/100"
    ],
    "answer": 1,
    "why": "Condition on the 17 flagged samples.",
    "task": "Draw a 2×2 table and compute both rates."
  },
  {
    "id": "ai-grounding",
    "group": "Technology",
    "level": "extension",
    "course": "ai",
    "title": "Grounded AI and verification",
    "concept": "Supply relevant evidence, generate an answer, then verify claims.",
    "rule": "Retrieval → generation → claim checks → human review.",
    "example": "A learning assistant retrieves a course passage and cites it; verify the passage actually supports the answer.",
    "limit": "Retrieval can be incomplete and models can still invent claims.",
    "question": "A cited page contradicts an AI answer. Next step?",
    "options": [
      "Trust the answer",
      "Remove citation",
      "Correct or withhold the claim"
    ],
    "answer": 2,
    "why": "A citation is useful only when it supports the claim.",
    "task": "Build a paper prototype with three facts, one unknown and an abstention rule.",
    "source": {
      "publisher": "NIST AI RMF",
      "url": "https://www.nist.gov/itl/ai-risk-management-framework"
    }
  },
  {
    "id": "cache",
    "group": "Technology",
    "level": "extension",
    "course": "web",
    "title": "Caching and web performance",
    "concept": "Reuse appropriate responses and revalidate when needed.",
    "rule": "Cache public immutable assets; keep private responses protected.",
    "example": "A versioned logo can be cached; a private result page should not be shared-cacheable.",
    "limit": "Do not cache private learner records in a public cache.",
    "question": "Which response is safe for shared caching if public and versioned?",
    "options": [
      "Private fee receipt",
      "Public logo",
      "Student results"
    ],
    "answer": 1,
    "why": "Public versioned assets are suitable candidates.",
    "task": "Sketch a cache policy for a course image, public page and private portal.",
    "source": {
      "publisher": "MDN HTTP caching",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching"
    }
  },
  {
    "id": "robot",
    "group": "Technology",
    "level": "extension",
    "course": "algorithms",
    "title": "Robotics feedback and fail-safe logic",
    "concept": "Use sensors to compare measured state with desired state.",
    "rule": "Sense → compare → act → check again.",
    "example": "A virtual robot stops at 20 cm or when its distance reading fails.",
    "limit": "A simulation is not proof of physical safety.",
    "question": "Sensor reading is missing; what should the simulation do?",
    "options": [
      "Stop and flag",
      "Move faster",
      "Assume safe"
    ],
    "answer": 0,
    "why": "Fail closed when a safety input is missing.",
    "task": "Draw a state diagram with normal, stop and fault states."
  },
  {
    "id": "energy-budget",
    "group": "Technology",
    "level": "extension",
    "course": "energy",
    "title": "Energy and climate systems",
    "concept": "Track energy entering, leaving and accumulating in a system.",
    "rule": "Change in stored energy = input − output over the same interval.",
    "example": "An illustrative system receives 100 units and loses 92; 8 units accumulate.",
    "limit": "Use matching units and time periods; this is not a real climate forecast.",
    "question": "Input 120, output 125. Storage change?",
    "options": [
      "+5",
      "−5",
      "245"
    ],
    "answer": 1,
    "why": "120−125=−5 units.",
    "task": "Compare three hypothetical energy budgets and identify assumptions.",
    "source": {
      "publisher": "NASA Earth energy budget",
      "url": "https://science.nasa.gov/earth/earth-observatory/climate-and-earths-energy-budget/"
    }
  },
  {
    "id": "sampling",
    "group": "Reasoning",
    "level": "extension",
    "course": "data",
    "title": "Sampling and bias",
    "concept": "Select evidence that represents the population being studied.",
    "rule": "Define population → sample → measure → disclose limitations.",
    "example": "A survey of only one top-scoring batch cannot represent every student.",
    "limit": "Larger biased samples can still give misleading results.",
    "question": "Best way to compare school-wide study habits?",
    "options": [
      "Only toppers",
      "Representative sample across classes",
      "Only volunteers from one club"
    ],
    "answer": 1,
    "why": "Coverage across classes reduces one obvious selection bias.",
    "task": "Design a fictional anonymous sampling plan."
  },
  {
    "id": "break-even",
    "group": "Math",
    "level": "extension",
    "course": "money",
    "title": "Break-even and margin",
    "concept": "Calculate contribution per unit before estimating break-even.",
    "rule": "Units = ceil(fixed cost/(price−variable cost)), if contribution is positive.",
    "example": "Fixed ₹300, price ₹25, variable ₹15: 30 units.",
    "limit": "No finite break-even at zero or negative contribution.",
    "question": "Fixed ₹600, contribution ₹40. Units?",
    "options": [
      "12",
      "15",
      "24"
    ],
    "answer": 1,
    "why": "600/40=15.",
    "task": "Compare two fictional pricing options without making a real purchase."
  }
];
export const methods=[...originalMethods.map(m=>({...m,hi:hindiMethods[m.id]})),...scienceMethods];
export const methodGroups=["Math","Reasoning","Technology","Physics","Chemistry","Biology"];
export function searchMethods(group="All",query="",level="All"){if(!["All",...methodGroups].includes(group)||!["All","foundation","extension"].includes(level)||typeof query!=="string"||query.length>100)throw new RangeError("Invalid filter");const words=query.trim().toLowerCase().split(/\s+/).filter(Boolean);return methods.filter(m=>(group==="All"||m.group===group)&&(level==="All"||m.level===level)&&words.every(w=>[m.title,m.concept,m.rule,m.group,m.hi?.title,m.hi?.concept].join(" ").toLowerCase().includes(w)));}
export function checkMethod(id,answer){const m=methods.find(x=>x.id===id);if(!m||!Number.isInteger(answer)||answer<0||answer>=m.options.length)throw new RangeError("Invalid practice");return {correct:answer===m.answer,explanation:m.why};}
