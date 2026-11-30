const details={
  "money": {
    "cost": [
      "A notebook costs ₹20; monthly rent is ₹500. At 100 sales, allocated rent is ₹5 each; selling at ₹30 gives ₹5 per notebook before other costs.",
      "Compare contribution at prices ₹25 and ₹30; find units needed to cover ₹500 rent."
    ],
    "cash": [
      "Buy 10 items at ₹20 and sell 5 at ₹30. Profit on sold items is ₹50, but cash change is −₹50; the remaining stock cost ₹100.",
      "Make columns for cash in, cash out and remaining inventory. Reconcile totals."
    ],
    "customer": [
      "A student misses bus updates twice a week and currently calls a friend. That is evidence of a specific recurring problem.",
      "Write three neutral interview questions about past behaviour, alternatives and frequency. Use fictional answers."
    ]
  },
  "ai": {
    "verify": [
      "An AI says a scholarship closes on 30 June. Locate the issuer's current notice, confirm year and eligibility, then mark the claim supported or unverified.",
      "Compare two fictional claims against their supplied evidence. Mark what is missing instead of guessing."
    ],
    "privacy": [
      "A study tool asks for a login OTP in chat. The OTP belongs only in the authorized sign-in workflow.",
      "Classify five fictional inputs as public, private or credentials. Replace private details with placeholders."
    ],
    "think": [
      "For 18% of 250, ask how to split 18% into 10% and 8%; calculate 25 + 20 yourself.",
      "Solve 24% of 150 before asking for a hint. Verify by multiplying 0.24 × 150."
    ]
  },
  "science": {
    "question": [
      "Compare the mass held by two paper bridge folds across the same gap; define failure as the first collapse.",
      "Write a testable question, independent variable, measured result and predicted outcome."
    ],
    "variables": [
      "Use the same paper size, bridge span and loading method. Only the fold changes.",
      "List three controls and one uncontrolled factor. Use safe lightweight objects only."
    ],
    "evidence": [
      "Three fictional trials yield 8, 9 and 13 units. Report all three and investigate the unusual observation rather than deleting it.",
      "Calculate the median and range, then explain why three trials cannot establish a universal rule."
    ]
  },
  "web": {
    "browser": [
      "A form has a visible label and input in HTML, spacing in CSS, and validation feedback in JavaScript.",
      "Sketch a labelled study planner form. Verify keyboard tab order and an empty-state message."
    ],
    "api": [
      "A timetable GET retrieves records. A POST submits a new task. The server checks permissions and data even if client validation succeeds.",
      "Draw request → validation → database → response. Add paths for unauthorized and invalid requests."
    ],
    "project": [
      "A task list should allow a user to add a valid title, reject an empty title and remove the correct item.",
      "Write three acceptance tests and one keyboard accessibility check before drawing the interface."
    ]
  },
  "algorithms": {
    "list": [
      "Use an array for a timetable in order and a map for looking up a fictional learner code.",
      "Choose a structure for ordered scores and for looking up a book by ID. Explain the trade-off."
    ],
    "search": [
      "In sorted [2,5,8,12,19,24,31], compare target 19 to 12, then 24, then 19.",
      "Count comparisons for linear and binary search for 31. Repeat on unsorted data and explain the limitation."
    ],
    "complexity": [
      "Doubling 1,024 sorted items to 2,048 adds at most one step to the usual binary-search bound; a full scan doubles its work.",
      "Compare 16, 32 and 64 items. Record worst-case scan steps and binary search comparison bounds."
    ]
  }
};
/** @typedef {{id:string,title:string,text:string,question:string,options:string[],answer:number,why:string,example?:string,activity?:string}} Lesson */
/** @typedef {{id:string,title:string,description:string,lessons:Lesson[]}} Course */
/** @param {Course[]} courses @returns {Course[]} */
export function enrichLessons(courses){return courses.map(c=>({...c,lessons:c.lessons.map(l=>{const d=details[c.id]?.[l.id];return d?{...l,example:l.example||d[0],activity:l.activity||d[1]}:l;})}));}
