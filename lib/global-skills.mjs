// Original learning content; external frameworks are inspiration, not copied curricula or accreditation.
export const references=Object.freeze([{country:"US / international",label:"ISTE student standards",url:"https://iste.org/standards/students",principle:"Learner agency, digital citizenship, creative problem-solving and computational thinking."},{country:"China",label:"Ministry of Education curriculum update",url:"https://en.moe.gov.cn/news/press_releases/202205/t20220507_625532.html",principle:"Early science, comprehensive practice and dedicated information technology."},{country:"Japan",label:"MEXT GIGA School",url:"https://www.mext.go.jp/a_menu/shotou/zyouhou/index.htm",principle:"Digital access and meaningful use of learning technology."},{country:"India",label:"Skill India Digital Hub",url:"https://www.skillindiadigital.gov.in/",principle:"Practical skilling, continued learning and career pathways."}]);
export const skillTracks=[
  {
    "id": "ai",
    "title": "AI & intelligent systems",
    "hi": "AI और बुद्धिमान सिस्टम",
    "course": "ai",
    "levels": [
      {
        "id": "ai-1",
        "level": 1,
        "title": "Verify AI answers",
        "hi": "AI उत्तर की जाँच",
        "concept": "Models predict plausible outputs; confidence is not evidence. Separate a claim, source and uncertainty.",
        "example": "An AI says a scholarship closes on Friday. Check the official notice and its date before using the answer.",
        "project": "Create a three-claim fact-check table using public information.",
        "question": "Which is strongest evidence for a deadline?",
        "options": [
          "A confident chatbot",
          "Current official notice",
          "A forwarded message"
        ],
        "answer": 1,
        "why": "The responsible authority publishes the actual deadline.",
        "evidence": "Three claims have source, date and verification result."
      },
      {
        "id": "ai-2",
        "level": 2,
        "title": "Measure model quality",
        "hi": "मॉडल की गुणवत्ता मापें",
        "concept": "Use a held-out test set not seen during tuning. Compare performance across groups and examine errors.",
        "example": "A classifier gets 18/20 right on new examples: 90% accuracy. If all errors affect one group, investigate.",
        "project": "Create 20 fictional examples, test a simple classification rule and report error types.",
        "question": "Why keep a separate test set?",
        "options": [
          "To make scores higher",
          "To hide errors",
          "To estimate performance on unseen inputs"
        ],
        "answer": 2,
        "why": "Reusing training examples can inflate measured quality.",
        "evidence": "Report accuracy, error categories and a limitation."
      },
      {
        "id": "ai-3",
        "level": 3,
        "title": "Design a grounded assistant",
        "hi": "स्रोत आधारित AI सहायक",
        "concept": "Retrieval supplies relevant evidence; generation must be checked against it. Reject unsupported claims and keep private data out.",
        "example": "A school FAQ assistant searches approved rules, cites the exact passage and says unknown when no rule matches.",
        "project": "Prototype a paper-based retrieval assistant with five approved snippets and eight test queries.",
        "question": "A retrieved snippet does not support an answer. What next?",
        "options": [
          "Withhold or correct the answer",
          "Invent a citation",
          "Increase confidence"
        ],
        "answer": 0,
        "why": "Grounding is useful only when the source supports the claim.",
        "evidence": "Eight tests include unsupported queries and no private records."
      }
    ]
  },
  {
    "id": "coding",
    "title": "Programming, web & cloud",
    "hi": "प्रोग्रामिंग, वेब और क्लाउड",
    "course": "web",
    "levels": [
      {
        "id": "coding-1",
        "level": 1,
        "title": "Think in algorithms",
        "hi": "एल्गोरिदम की सोच",
        "concept": "An algorithm is a finite sequence of precise steps. Test normal inputs and boundary conditions.",
        "example": "For sorted scores, binary search halves the candidate range each step; unsorted scores need another approach.",
        "project": "Write pseudocode for searching a library catalogue and trace three inputs.",
        "question": "Binary search requires what?",
        "options": [
          "Sorted search space",
          "A cloud server",
          "Duplicate items"
        ],
        "answer": 0,
        "why": "The ordering allows each comparison to eliminate half the candidates.",
        "evidence": "Trace successful, missing and empty inputs."
      },
      {
        "id": "coding-2",
        "level": 2,
        "title": "Build accessible software",
        "hi": "सुलभ सॉफ्टवेयर बनाएं",
        "concept": "Separate data, interface and logic. Use semantic controls and validate inputs on both client and server.",
        "example": "A task-list form rejects an empty title and supports keyboard navigation; server validation repeats the check.",
        "project": "Sketch or build a small task tracker with empty, invalid and success states.",
        "question": "Where must an authorization decision be enforced?",
        "options": [
          "Button colour",
          "Only in browser",
          "Trusted server"
        ],
        "answer": 2,
        "why": "Client-side code is controlled by the user.",
        "evidence": "Demonstrate keyboard use and three validation cases."
      },
      {
        "id": "coding-3",
        "level": 3,
        "title": "Design reliable services",
        "hi": "विश्वसनीय सेवाएँ बनाएं",
        "concept": "Services need bounded requests, retries with idempotency, monitoring and recovery plans. Start with the simplest architecture.",
        "example": "A network timeout follows an order submission. The same idempotency key returns the original result instead of creating another order.",
        "project": "Design a fictional order API, error contract and retry test; use paper or local code.",
        "question": "What prevents duplicate orders on a retry?",
        "options": [
          "A larger logo",
          "A server-enforced idempotency key",
          "Ignoring timeouts"
        ],
        "answer": 1,
        "why": "A stable key associates repeated requests with one intended operation.",
        "evidence": "Show request/response, retry behavior and an access-control test."
      }
    ]
  },
  {
    "id": "robotics",
    "title": "Robotics, IoT & chips",
    "hi": "रोबोटिक्स, IoT और चिप्स",
    "course": "science",
    "levels": [
      {
        "id": "robotics-1",
        "level": 1,
        "title": "Sense, compute, act",
        "hi": "सेंसर, गणना और क्रिया",
        "concept": "Sensors measure, processors decide and actuators act. A system should account for invalid readings.",
        "example": "A virtual plant-watering controller checks moisture and waters only below a threshold.",
        "project": "Draw a sensor–controller–actuator diagram for a fictional greenhouse.",
        "question": "Which component measures moisture?",
        "options": [
          "Actuator",
          "Sensor",
          "Display"
        ],
        "answer": 1,
        "why": "Sensors convert a physical quantity into a signal.",
        "evidence": "Label input, decision and output; use no live electrical equipment."
      },
      {
        "id": "robotics-2",
        "level": 2,
        "title": "Design feedback control",
        "hi": "फीडबैक नियंत्रण",
        "concept": "Feedback compares measurement to a target. Hysteresis separates on/off thresholds to avoid rapid switching.",
        "example": "Switch virtual cooling on above 30°C and off below 28°C; readings around 29°C do not repeatedly toggle.",
        "project": "Trace a controller across ten simulated temperature readings, including a missing value.",
        "question": "What helps prevent repeated on/off switching?",
        "options": [
          "Hysteresis",
          "Removing sensors",
          "Always switching"
        ],
        "answer": 0,
        "why": "Separate thresholds create a stable band.",
        "evidence": "Trace includes missing readings and safe fallback."
      },
      {
        "id": "robotics-3",
        "level": 3,
        "title": "Test an embedded system",
        "hi": "एम्बेडेड सिस्टम की जाँच",
        "concept": "A processor, memory and interfaces have power, latency and reliability constraints. Fail-safe behavior matters more than a perfect demo.",
        "example": "A sensor node samples once per minute rather than continuously to reduce power; it records failed readings separately.",
        "project": "Design a simulated flood warning node with a power budget, alert logic and failure modes.",
        "question": "What should a safety-related sensor do when its data is invalid?",
        "options": [
          "Report normal conditions",
          "Invent a value",
          "Report uncertainty and trigger safe review"
        ],
        "answer": 2,
        "why": "A missing signal is not proof that conditions are safe.",
        "evidence": "Provide a block diagram, timing budget and three fault tests."
      }
    ]
  },
  {
    "id": "data",
    "title": "Data science & mathematics",
    "hi": "डेटा साइंस और गणित",
    "course": "data",
    "levels": [
      {
        "id": "data-1",
        "level": 1,
        "title": "Compare rates fairly",
        "hi": "दर की सही तुलना",
        "concept": "Raw counts can mislead when groups have different sizes. Use a consistent denominator.",
        "example": "12 of 20 students pass in A (60%); 30 of 60 pass in B (50%).",
        "project": "Compare two fictional class results and draw a labelled chart.",
        "question": "Which group has higher pass rate?",
        "options": [
          "B",
          "A",
          "Equal"
        ],
        "answer": 1,
        "why": "60% exceeds 50% despite a smaller count.",
        "evidence": "Show both denominators, rates and chart units."
      },
      {
        "id": "data-2",
        "level": 2,
        "title": "Measure uncertainty",
        "hi": "अनिश्चितता समझें",
        "concept": "Sampling bias is different from random error. Larger biased samples may still misrepresent the population.",
        "example": "A survey at a cricket club cannot reliably estimate every school's favourite sport.",
        "project": "Design a stratified fictional school survey, including nonresponse assumptions.",
        "question": "What most improves coverage?",
        "options": [
          "Only surveying club members",
          "Increasing the same biased sample",
          "Sampling across relevant groups"
        ],
        "answer": 2,
        "why": "Coverage across groups reduces obvious selection bias.",
        "evidence": "Define population, sampling plan and one limitation."
      },
      {
        "id": "data-3",
        "level": 3,
        "title": "Evaluate a data decision",
        "hi": "डेटा आधारित निर्णय",
        "concept": "A useful analysis separates correlation from causation, tests alternative explanations and measures outcomes.",
        "example": "A shop sees higher sales on rainy days; holidays and promotions may also explain the pattern.",
        "project": "Create a synthetic dataset, compare two hypotheses and specify a fair follow-up test.",
        "question": "Correlation alone establishes what?",
        "options": [
          "An association, not causation",
          "A guaranteed cause",
          "A future prediction"
        ],
        "answer": 0,
        "why": "Other variables or chance may explain the association.",
        "evidence": "Provide reproducible calculations and alternative explanations."
      }
    ]
  },
  {
    "id": "cyber",
    "title": "Cybersecurity & digital safety",
    "hi": "साइबर सुरक्षा और डिजिटल सुरक्षा",
    "course": "ai",
    "levels": [
      {
        "id": "cyber-1",
        "level": 1,
        "title": "Recognize online scams",
        "hi": "ऑनलाइन धोखाधड़ी पहचानें",
        "concept": "Treat urgent requests for PINs, OTPs or passwords as suspicious. Verify through an independent official channel.",
        "example": "A message claims a refund requires your UPI PIN. Stop; receiving money does not require authorizing a payment.",
        "project": "Make a safe decision checklist for five fictional messages, without clicking links.",
        "question": "A stranger asks for an OTP. What do you do?",
        "options": [
          "Share it",
          "Stop and verify independently",
          "Forward it publicly"
        ],
        "answer": 1,
        "why": "An OTP can authorize access; keep it private.",
        "evidence": "Checklist covers verification, privacy and reporting."
      },
      {
        "id": "cyber-2",
        "level": 2,
        "title": "Design account protection",
        "hi": "खाता सुरक्षा बनाएं",
        "concept": "Use unique passwords or passkeys, multifactor authentication, updates and least privilege. Never collect real credentials in practice.",
        "example": "A classroom app gives students read-only assignment access and teachers edit access.",
        "project": "Create a fictional role-permission matrix and identify unnecessary privileges.",
        "question": "Which design reduces unnecessary access?",
        "options": [
          "Everyone is admin",
          "Shared credentials",
          "Least privilege"
        ],
        "answer": 2,
        "why": "Each role should receive only the permissions it needs.",
        "evidence": "Matrix separates student, teacher and administrator roles."
      },
      {
        "id": "cyber-3",
        "level": 3,
        "title": "Threat model a service",
        "hi": "सुरक्षा जोखिम का मॉडल",
        "concept": "Identify assets, trust boundaries, likely failures and defensive controls. Test only systems you own or have permission to test.",
        "example": "A practice portal verifies the learner's identity before returning results; a guessed ID must not reveal another learner's score.",
        "project": "Draw a threat model for a fictional classroom portal and propose defensive tests.",
        "question": "What should a server do for another student's private score request?",
        "options": [
          "Deny access",
          "Rely on hidden URL",
          "Show the score"
        ],
        "answer": 0,
        "why": "Authorization is enforced for every protected record.",
        "evidence": "Document assets, permission checks and recovery plan."
      }
    ]
  },
  {
    "id": "energy",
    "title": "Clean energy & climate engineering",
    "hi": "स्वच्छ ऊर्जा और जलवायु इंजीनियरिंग",
    "course": "energy",
    "levels": [
      {
        "id": "energy-1",
        "level": 1,
        "title": "Read electricity use",
        "hi": "बिजली की खपत समझें",
        "concept": "Energy equals power multiplied by time. A kilowatt-hour measures energy, not instantaneous power.",
        "example": "A 100 W fan runs for 5 hours: 0.5 kWh.",
        "project": "Compare two fictional appliances using label wattage and daily hours.",
        "question": "A 200 W device runs 3 hours. Energy?",
        "options": [
          "6 kWh",
          "0.6 kWh",
          "600 kWh"
        ],
        "answer": 1,
        "why": "0.2 kW × 3 h = 0.6 kWh.",
        "evidence": "Use units and state tariff assumptions; do not open equipment."
      },
      {
        "id": "energy-2",
        "level": 2,
        "title": "Compare energy systems",
        "hi": "ऊर्जा प्रणालियों की तुलना",
        "concept": "Output varies with conditions; solar generation estimates need rated power, effective sun-hours and losses.",
        "example": "A 1 kW array with 4 equivalent sun-hours and 80% efficiency delivers roughly 3.2 kWh/day.",
        "project": "Compare hypothetical rooftop generation with a daily demand profile.",
        "question": "Which estimate includes losses?",
        "options": [
          "4 kWh",
          "5 kWh",
          "3.2 kWh"
        ],
        "answer": 2,
        "why": "1×4×0.8=3.2 kWh.",
        "evidence": "Show assumptions and a cloudy-day sensitivity case."
      },
      {
        "id": "energy-3",
        "level": 3,
        "title": "Optimize a resilient design",
        "hi": "टिकाऊ ऊर्जा डिजाइन",
        "concept": "Balance demand, storage, cost, reliability and maintenance. A model is not an electrical installation plan.",
        "example": "A virtual microgrid prioritizes lighting and refrigeration during a simulated shortage.",
        "project": "Design a paper microgrid scenario with three demand levels and a storage limit.",
        "question": "What should a resilience plan prioritize?",
        "options": [
          "Essential loads and safe limits",
          "Maximum consumption",
          "Ignoring storage limits"
        ],
        "answer": 0,
        "why": "Priorities reduce harm when supply is limited.",
        "evidence": "Compare three scenarios and explicitly state model limits."
      }
    ]
  },
  {
    "id": "business",
    "title": "Entrepreneurship & financial literacy",
    "hi": "उद्यमिता और वित्तीय समझ",
    "course": "money",
    "levels": [
      {
        "id": "business-1",
        "level": 1,
        "title": "Understand unit economics",
        "hi": "प्रति इकाई लागत समझें",
        "concept": "Revenue is sales income; contribution subtracts variable cost; profit also subtracts fixed costs.",
        "example": "A fictional notebook sells for ₹40 and costs ₹25 per unit, contributing ₹15 before fixed costs.",
        "project": "Build a mock shop budget with 10 items and a spending limit.",
        "question": "Contribution per ₹40 item costing ₹25?",
        "options": [
          "₹65",
          "₹25",
          "₹15"
        ],
        "answer": 2,
        "why": "Revenue minus variable cost is ₹15.",
        "evidence": "Show sales, variable cost, fixed cost and profit separately."
      },
      {
        "id": "business-2",
        "level": 2,
        "title": "Validate customer needs",
        "hi": "ग्राहक की जरूरत जाँचें",
        "concept": "A business idea is a hypothesis. Collect evidence from suitable participants before investing.",
        "example": "A pretend stationery service compares wait time and price with alternatives before choosing its offer.",
        "project": "Create a fictional survey and two competing business concepts; avoid collecting personal data.",
        "question": "Which is stronger evidence?",
        "options": [
          "Observed demand and feedback",
          "Founder preference",
          "A viral slogan"
        ],
        "answer": 0,
        "why": "Evidence about actual needs is more useful than preference.",
        "evidence": "State assumptions, feedback and a revised idea."
      },
      {
        "id": "business-3",
        "level": 3,
        "title": "Plan sustainable growth",
        "hi": "टिकाऊ विकास की योजना",
        "concept": "Growth can consume cash even when accounting profit is positive. Model payment timing and inventory separately.",
        "example": "A business pays ₹1,000 today and receives ₹1,400 next month; it needs cash before the sale is collected.",
        "project": "Build a three-month synthetic cash-flow model with a pessimistic case.",
        "question": "Which measure captures whether bills can be paid now?",
        "options": [
          "Logo quality",
          "Available cash",
          "Projected revenue alone"
        ],
        "answer": 1,
        "why": "Cash timing determines short-term ability to pay.",
        "evidence": "Include cash balances, break-even and downside scenario."
      }
    ]
  },
  {
    "id": "design",
    "title": "Design, engineering & manufacturing",
    "hi": "डिजाइन, इंजीनियरिंग और निर्माण",
    "course": "design",
    "levels": [
      {
        "id": "design-1",
        "level": 1,
        "title": "Prototype before building",
        "hi": "बनाने से पहले नमूना तैयार करें",
        "concept": "Translate a problem into requirements and test a low-cost prototype before committing resources.",
        "example": "A paper timetable prototype reveals that students cannot find exam dates quickly.",
        "project": "Draw two versions of a school notice and compare task steps.",
        "question": "Which best tests the design?",
        "options": [
          "Number of colours",
          "Observe task completion",
          "Designer opinion"
        ],
        "answer": 1,
        "why": "A task measures usefulness rather than decoration.",
        "evidence": "Show requirement, prototype and observed issue."
      },
      {
        "id": "design-2",
        "level": 2,
        "title": "Improve quality systematically",
        "hi": "गुणवत्ता में सुधार",
        "concept": "Measure defects consistently, identify likely root causes and test one change at a time.",
        "example": "A fictional factory has 5 defects in 100 units; after one controlled change it has 2 in 100.",
        "project": "Use a synthetic defect log and a before/after comparison.",
        "question": "What makes the comparison useful?",
        "options": [
          "Change everything at once",
          "Hide defects",
          "Same measurement and comparable conditions"
        ],
        "answer": 2,
        "why": "Consistent measurements support meaningful comparison.",
        "evidence": "Report defect rate, changed variable and uncertainty."
      },
      {
        "id": "design-3",
        "level": 3,
        "title": "Plan a robust product",
        "hi": "मजबूत उत्पाद की योजना",
        "concept": "Engineering balances usability, tolerance, cost, safety and repair. Document failure modes rather than hiding them.",
        "example": "A paper phone stand must hold a model weight; the design compares two fold patterns under equal conditions.",
        "project": "Design a safe paper model and compare three design constraints with a simple test plan.",
        "question": "What improves reproducibility?",
        "options": [
          "Documented conditions and measurements",
          "Only photographs",
          "Unstated assumptions"
        ],
        "answer": 0,
        "why": "Others need the same procedure to repeat the result.",
        "evidence": "Record constraints, repeatable tests and an iteration."
      }
    ]
  },
  {
    "id": "communication",
    "title": "English, communication & global collaboration",
    "hi": "अंग्रेज़ी, संवाद और वैश्विक सहयोग",
    "course": "communication",
    "levels": [
      {
        "id": "communication-1",
        "level": 1,
        "title": "Explain a useful idea",
        "hi": "विचार स्पष्ट करें",
        "concept": "Use a claim, evidence and next step. Plain language works across backgrounds.",
        "example": "Instead of 'the app is bad', say 'the form failed twice; test the required field next'.",
        "project": "Write a short English project update, then explain it in Hindi or another comfortable language.",
        "question": "Which update is most useful?",
        "options": [
          "Specific result and next step",
          "Blame the team",
          "Unclear complaint"
        ],
        "answer": 0,
        "why": "Evidence and action support collaboration.",
        "evidence": "Include result, blocker and next step."
      },
      {
        "id": "communication-2",
        "level": 2,
        "title": "Work across perspectives",
        "hi": "अलग दृष्टिकोण के साथ काम",
        "concept": "Ask clarifying questions, summarize decisions and distinguish disagreement from personal criticism.",
        "example": "Two fictional teammates propose different budgets. Agree on a decision criterion and compare estimates.",
        "project": "Write a short bilingual decision memo with both perspectives.",
        "question": "What improves a disagreement?",
        "options": [
          "Personal criticism",
          "Ignoring evidence",
          "Shared criteria and evidence"
        ],
        "answer": 2,
        "why": "A shared criterion makes differences testable.",
        "evidence": "Include alternatives, decision and unresolved question."
      },
      {
        "id": "communication-3",
        "level": 3,
        "title": "Present a professional portfolio",
        "hi": "पेशेवर पोर्टफोलियो प्रस्तुत करें",
        "concept": "Show the problem, your contribution, evidence of results and limitations. Never invent credentials.",
        "example": "A student demonstrates a local prototype and includes the test log and known failures.",
        "project": "Create a one-page portfolio summary using fictional or nonpersonal project data.",
        "question": "What is credible portfolio evidence?",
        "options": [
          "Unverified claims",
          "Reproducible project result",
          "A fake certificate"
        ],
        "answer": 1,
        "why": "Evidence is stronger than unsupported credentials.",
        "evidence": "Describe contribution, test result and next improvement."
      }
    ]
  },
  {
    "id": "biotech",
    "title": "Biotechnology & scientific reasoning",
    "hi": "जैव प्रौद्योगिकी और वैज्ञानिक सोच",
    "course": "science",
    "levels": [
      {
        "id": "biotech-1",
        "level": 1,
        "title": "Understand biological information",
        "hi": "जैविक जानकारी समझें",
        "concept": "DNA stores information; proteins perform many cellular functions. Environment and genes can both influence traits.",
        "example": "A gene may encode a protein involved in a cellular pathway, not an inevitable life outcome.",
        "project": "Draw a conceptual DNA–RNA–protein diagram and label assumptions.",
        "question": "Which molecule stores hereditary information in most organisms?",
        "options": [
          "Water",
          "DNA",
          "Starch"
        ],
        "answer": 1,
        "why": "DNA carries inherited genetic information in cellular organisms.",
        "evidence": "Diagram distinguishes genetic information from observed traits."
      },
      {
        "id": "biotech-2",
        "level": 2,
        "title": "Design fair experiments",
        "hi": "निष्पक्ष प्रयोग की योजना",
        "concept": "Controls, replicates and consistent conditions help isolate a variable. Use safe simulations rather than biological samples.",
        "example": "A fictional plant-growth study compares equal light and water but different soil conditions.",
        "project": "Plan a simulated plant study with a control and repeat measurements.",
        "question": "Why include a control?",
        "options": [
          "To establish comparison",
          "To guarantee hypothesis",
          "To hide variation"
        ],
        "answer": 0,
        "why": "A control provides a baseline for comparison.",
        "evidence": "State hypothesis, control, repetitions and safe scope."
      },
      {
        "id": "biotech-3",
        "level": 3,
        "title": "Evaluate health technology evidence",
        "hi": "स्वास्थ्य तकनीक के प्रमाण जाँचें",
        "concept": "Sensitivity and specificity describe different aspects of test performance. Predictive values depend on prevalence.",
        "example": "In a synthetic dataset, 8 true positives and 9 false positives yield 8/17 positive predictive value.",
        "project": "Use a fictional confusion matrix to explain why test errors and privacy matter; do not diagnose anyone.",
        "question": "Which denominator defines positive predictive value?",
        "options": [
          "All people",
          "All actual positives",
          "All positive test results"
        ],
        "answer": 2,
        "why": "It conditions on positive test results.",
        "evidence": "Report confusion matrix, both error types and ethical limits."
      }
    ]
  }
];
const lessons=new Map(skillTracks.flatMap(t=>t.levels.map(l=>[l.id,l])));
export const levelNames=["Starter","Intermediate","Advanced / Pro practice"];
export function normalizeSkillProgress(input){const valid=new Set(Array.isArray(input)?input.filter(x=>typeof x==="string"&&lessons.has(x)):[]);return skillTracks.flatMap(t=>{const done=[];for(const l of t.levels){if(!valid.has(l.id))break;done.push(l.id);}return done;});}
export function skillLesson(id){return lessons.get(id);}
export function checkSkill(progress,id,answer,projectDone){const l=lessons.get(id),done=normalizeSkillProgress(progress);if(!l||!Number.isInteger(answer)||answer<0||answer>=l.options.length||typeof projectDone!=="boolean")throw new RangeError("Invalid practice");const track=skillTracks.find(t=>t.levels.some(x=>x.id===id));if(track.levels.slice(0,l.level-1).some(x=>!done.includes(x.id)))throw new RangeError("Complete the prior level first");const correct=answer===l.answer;return {correct,why:l.why,completed:correct&&projectDone,progress:normalizeSkillProgress(correct&&projectDone?[...done,id]:done)};}
