import {courses,normalizeProgress} from "./courses.mjs";
import {selectStudioModules,normalizeStudioProgress} from "./deep-studios.mjs";
import {skillTracks,normalizeSkillProgress} from "./global-skills.mjs";
import {skillProjects,normalizeProjectProgress} from "./skill-projects.mjs";
import {researchLabs,normalizeEvidence} from "./future-research-studio.mjs";
export const opportunityLeads=[
  {
    "id": "catalog",
    "sector": "E-commerce",
    "title": "Local seller catalogue and order readiness",
    "hi": "स्थानीय विक्रेता कैटलॉग",
    "buyer": "Small retailers and artisans",
    "gap": "Incomplete product details, inconsistent variants, poor product photos and untracked orders can prevent sales.",
    "discover": "Audit 10 fictional listings against a catalogue rubric; ask authorized adult sellers which corrections consume time.",
    "pilot": "Offer a fixed-scope catalogue cleanup and record before/after completeness, turnaround and cost.",
    "scale": "Recurring catalogue quality support across one product category; standardize templates before adding sellers.",
    "blockers": "Seller authorization, inventory accuracy, rights to photos, platform terms and fee changes.",
    "caution": "Never claim more sales from better photos alone. Verify with order and return records."
  },
  {
    "id": "returns",
    "sector": "E-commerce",
    "title": "Returns prevention and reverse logistics",
    "hi": "रिटर्न कम करने की सेवा",
    "buyer": "Small apparel and home-product sellers",
    "gap": "Wrong sizes, misleading specifications or damaged packaging create avoidable returns.",
    "discover": "Group 30 fictional returns by reason; compare policy, product description and packaging. Confirm real patterns only using authorized aggregated data.",
    "pilot": "Pilot one improved size guide or pack checklist; measure returns per delivered order and net contribution.",
    "scale": "Category-specific return insights and seller training; only expand after comparable measured outcomes.",
    "blockers": "Consumer rights, reverse freight, refurbishment losses, privacy and seasonality.",
    "caution": "A return may be legitimate. Do not obstruct valid refunds."
  },
  {
    "id": "b2b",
    "sector": "E-commerce",
    "title": "Repeat B2B procurement for small shops",
    "hi": "छोटी दुकानों की खरीद व्यवस्था",
    "buyer": "Retailers, workshops and small offices",
    "gap": "Repeated small purchases may involve unpredictable lead times, stockouts and inconsistent quotations.",
    "discover": "Compare five fictional supplier offers on landed cost, minimum order, delivery and fill rate. Verify repeat purchase frequency with buyers.",
    "pilot": "Coordinate one lawful, nonbinding trial quotation and measure reliability; do not handle student money.",
    "scale": "Specialize in repeat replenishment and exception handling rather than listing everything.",
    "blockers": "Working capital, credit risk, invoice accuracy, supplier quality and logistics.",
    "caution": "Low unit price is not a verified cost advantage after freight and minimum orders."
  },
  {
    "id": "craft",
    "sector": "Non-tech",
    "title": "Artisan product readiness and packaging",
    "hi": "हस्तशिल्प उत्पाद और पैकेजिंग",
    "buyer": "Craft producers and regional brands",
    "gap": "Products may lack standardized dimensions, fair labour costing and damage-resistant packaging.",
    "discover": "Compare three fictional specifications; ask authorized producers about rejected orders and repeat buyers.",
    "pilot": "Create a paper quality spec, cost sheet and packaging comparison; test safely with nonfragile samples.",
    "scale": "Coordinate batch quality, catalogue readiness and repeat business with consent.",
    "blockers": "Cultural rights, origin claims, labour costs, damage and seasonality.",
    "caution": "Never invent GI status or use unlicensed cultural designs."
  },
  {
    "id": "hospitality",
    "sector": "Non-tech",
    "title": "Accessible local experiences and event operations",
    "hi": "सुलभ स्थानीय अनुभव",
    "buyer": "Tour operators, venues and local service providers",
    "gap": "Inconsistent schedules, unclear prices and access information can create missed bookings.",
    "discover": "Compare fictional itineraries and public service descriptions; identify access and timing gaps.",
    "pilot": "Pilot a paper booking workflow and contingency checklist with simulated demand.",
    "scale": "Develop standard service briefs, provider training and transparent booking coordination.",
    "blockers": "Approvals, safety, accessibility, cancellation rules and seasonal capacity.",
    "caution": "Learners do not organize real trips or collect guests' personal data without supervision."
  },
  {
    "id": "care",
    "sector": "Non-tech",
    "title": "Nonclinical appointment coordination",
    "hi": "गैर-चिकित्सकीय अपॉइंटमेंट सहायता",
    "buyer": "Clinics, caregivers and community service offices",
    "gap": "Confusing directions, service availability and coordination may delay access.",
    "discover": "Map a fictional appointment journey; identify repeated waits and missing information. Do not collect patient records.",
    "pilot": "Test an accessible information sheet and mock referral pathway with qualified review.",
    "scale": "Support scheduling, navigation and authorized service information; clinical care remains separate.",
    "blockers": "Consent, privacy, qualification, safeguarding and accurate information.",
    "caution": "No diagnosis, treatment recommendation or medical-record access."
  },
  {
    "id": "food",
    "sector": "Non-tech",
    "title": "Food-service waste and stock planning",
    "hi": "खाद्य सेवा में अपव्यय कम करना",
    "buyer": "Canteens and small food businesses",
    "gap": "Overproduction and stock imbalance can waste resources and margin.",
    "discover": "Compare fictional daily demand and waste; obtain aggregated authorized counts only for real work.",
    "pilot": "Model two preparation schedules and calculate waste cost; qualified food-safety review before changes.",
    "scale": "Create standard demand reports and training for one food-service category.",
    "blockers": "Hygiene, expiry, food licensing, demand uncertainty and storage conditions.",
    "caution": "Never assume unsold food is safe to resell."
  },
  {
    "id": "learning",
    "sector": "Non-tech",
    "title": "Local learning support and training services",
    "hi": "स्थानीय शिक्षण सहायता",
    "buyer": "Tutors, training centres and community learning groups",
    "gap": "Attendance alone may hide foundational learning gaps and inconsistent materials.",
    "discover": "Compare three fictional learner tasks and find which competency is missing.",
    "pilot": "Create an original paper learning activity, answer explanation and formative check with educator review.",
    "scale": "Build a reviewed topic-specific curriculum and reliable feedback process.",
    "blockers": "Child safeguarding, educator qualifications, language access, copyright and assessment validity.",
    "caution": "No guaranteed grades, jobs or collection of private student information."
  }
];
export const appliedPrograms=[
  {
    "id": "commerce",
    "title": "E-commerce operations",
    "category": "Non-tech & commerce",
    "course": "money",
    "href": "/venture#market-gap",
    "stages": [
      {
        "id": "commerce-1",
        "title": "Starter: choose a buyer and product",
        "concept": "Find a specific buyer, compare existing options and identify a frequent need. Marketplace popularity does not prove demand.",
        "task": "Compare 3 listings on net price, specifications, delivery and returns.",
        "question": "The buyer needs reliable delivery; which test is stronger?",
        "options": [
          "Copy a trending listing",
          "Compare actual delivered alternatives",
          "Buy large inventory first"
        ],
        "answer": 1,
        "why": "Compare alternatives before taking inventory risk."
      },
      {
        "id": "commerce-2",
        "title": "Applied: catalogue and fulfilment",
        "concept": "A clear listing needs accurate variants, units, price, stock, rights-cleared images and a predictable fulfilment process.",
        "task": "Prepare 5 fictional SKUs and simulate order, cancellation, return and reconciliation.",
        "question": "When should stock be reduced?",
        "options": [
          "After confirmed reservation or sale according to policy",
          "Whenever a page is viewed",
          "Only after a return"
        ],
        "answer": 0,
        "why": "Use confirmed inventory events; avoid overselling."
      },
      {
        "id": "commerce-3",
        "title": "Advanced: profitable channel strategy",
        "concept": "Measure contribution after fees, shipping, ads and returns. Expand only when repeated orders and settlement cash support it.",
        "task": "Compare marketplace, open network and direct channels; stress-test return rate and price.",
        "question": "What should determine scaling?",
        "options": [
          "Gross revenue alone",
          "Follower count",
          "Positive stressed contribution and repeatable fulfilment"
        ],
        "answer": 2,
        "why": "Growth without durable economics can amplify losses."
      }
    ]
  },
  {
    "id": "market",
    "title": "Market research and hidden opportunity discovery",
    "category": "Non-tech & commerce",
    "course": "data",
    "href": "/venture#market-gap",
    "stages": [
      {
        "id": "market-1",
        "title": "Starter: observe recurring friction",
        "concept": "Look for repeated delays, defects, missing access, expensive workarounds or underserved customers. A complaint is a signal, not proof of demand.",
        "task": "Write 5 fictional problems and identify affected buyer and current workaround.",
        "question": "Which evidence is stronger?",
        "options": [
          "A viral post",
          "Repeated observed workaround",
          "An idea with no buyer"
        ],
        "answer": 1,
        "why": "Observed behaviour is a better lead than attention."
      },
      {
        "id": "market-2",
        "title": "Applied: validate a narrow gap",
        "concept": "Compare three alternatives on price, reliability and scope. Ask potential buyers about past behaviour with consent, not just whether they like the idea.",
        "task": "Prepare a comparison table and a fictional interview plan with disconfirming evidence.",
        "question": "Which question is best?",
        "options": [
          "Would you buy anything I build?",
          "Is my idea great?",
          "When did you last face the problem and what did you do?"
        ],
        "answer": 2,
        "why": "Past behaviour reduces hypothetical bias."
      },
      {
        "id": "market-3",
        "title": "Advanced: design a bounded pilot",
        "concept": "Set a target, budget cap, stopping condition and acceptance criteria before testing. Do not expand a pilot merely because some people liked it.",
        "task": "Write a 30-day test plan, baseline, cost, success metric and failure rule.",
        "question": "If the pilot fails the agreed threshold?",
        "options": [
          "Stop or revise based on evidence",
          "Hide the result",
          "Increase spending automatically"
        ],
        "answer": 0,
        "why": "Stopping rules protect time and capital."
      }
    ]
  },
  {
    "id": "people",
    "title": "Leadership, service and communication",
    "category": "Non-tech & commerce",
    "course": "communication",
    "href": "/india-skills#deep-studio",
    "stages": [
      {
        "id": "people-1",
        "title": "Starter: clear communication",
        "concept": "Use a claim, evidence and next action. Listen to others and keep requests specific.",
        "task": "Write a mock issue report and ask a peer to identify the decision.",
        "question": "Best report?",
        "options": [
          "They always fail",
          "The count differs by 2; reconcile before dispatch",
          "Ignore it"
        ],
        "answer": 1,
        "why": "Evidence and next steps improve collaboration."
      },
      {
        "id": "people-2",
        "title": "Applied: service recovery",
        "concept": "Document what was promised, what happened, responsible owner and a fair remedy. Protect customer information.",
        "task": "Role-play three service failures and compare resolution time and fairness.",
        "question": "What should be prioritized?",
        "options": [
          "Hide complaints",
          "Promise anything",
          "Correct facts, fair resolution and escalation"
        ],
        "answer": 2,
        "why": "Fair recovery protects trust."
      },
      {
        "id": "people-3",
        "title": "Advanced: operational leadership",
        "concept": "Define process ownership, performance indicators and escalation. Review results without blaming workers or hiding risks.",
        "task": "Build a fictional team schedule, handover and exception dashboard.",
        "question": "When an indicator worsens?",
        "options": [
          "Investigate process evidence and agree a test",
          "Punish without evidence",
          "Change the metric to look better"
        ],
        "answer": 0,
        "why": "Measure process changes responsibly."
      }
    ]
  },
  {
    "id": "creative",
    "title": "Creative design and local enterprise",
    "category": "Non-tech & commerce",
    "course": "design",
    "href": "/missions#deep-studio",
    "stages": [
      {
        "id": "creative-1",
        "title": "Starter: audience and originality",
        "concept": "Understand audience needs; create an original design rather than copying protected artwork.",
        "task": "Sketch two packaging or story concepts and explain their audience.",
        "question": "Which design can you use?",
        "options": [
          "A competitor's protected design without consent",
          "An original design or one licensed for the use",
          "Any image found online"
        ],
        "answer": 1,
        "why": "Usage rights and originality matter."
      },
      {
        "id": "creative-2",
        "title": "Applied: quality and costing",
        "concept": "Include labour, materials, wastage, overhead and distribution. Set a measurable specification.",
        "task": "Cost three fictional products and test a paper quality checklist.",
        "question": "Which cost is often missed?",
        "options": [
          "Only the selling price",
          "Audience count",
          "Labour and waste"
        ],
        "answer": 2,
        "why": "Real costs extend beyond materials."
      },
      {
        "id": "creative-3",
        "title": "Advanced: distribution and sustainable brand",
        "concept": "Test repeat buyers, fulfilment capacity, rights and cash before expanding a product range.",
        "task": "Compare two channels using contribution and return risk; plan a small batch test.",
        "question": "Best scaling evidence?",
        "options": [
          "Consistent quality, repeat demand and positive contribution",
          "Likes only",
          "A copied design"
        ],
        "answer": 0,
        "why": "Sustainable brands require evidence."
      }
    ]
  },
  {
    "id": "systems",
    "title": "AI, software and reliable systems",
    "category": "Technology & science",
    "course": "ai",
    "href": "/skills#project-lab",
    "stages": [
      {
        "id": "systems-1",
        "title": "Starter: define the problem",
        "concept": "Separate inputs, outputs and evidence. Models can be wrong even when confident.",
        "task": "Write five fictional rules and label ten questions.",
        "question": "Strongest answer?",
        "options": [
          "Evidence-linked or explicitly uncertain",
          "Always confident",
          "Use private records"
        ],
        "answer": 0,
        "why": "Ground answers in available evidence."
      },
      {
        "id": "systems-2",
        "title": "Applied: compare and test",
        "concept": "Measure failures, latency and missing evidence. Validate input and permissions at a trusted boundary.",
        "task": "Compare two simple workflows with identical test cases.",
        "question": "What test is necessary?",
        "options": [
          "Only one successful request",
          "Invalid input and authorized denial cases",
          "Animation speed alone"
        ],
        "answer": 1,
        "why": "Negative tests reveal unsafe failures."
      },
      {
        "id": "systems-3",
        "title": "Advanced: reliability and deployment",
        "concept": "Use a repeatable baseline, bounded budgets, monitoring, rollback and human review for consequential decisions.",
        "task": "Design a deployment gate and simulate a failure.",
        "question": "Release after?",
        "options": [
          "Skipping failed tests",
          "Ignoring changed data",
          "Verified checks, rollback readiness and bounded risk"
        ],
        "answer": 2,
        "why": "Release evidence matters more than speed alone."
      }
    ]
  },
  {
    "id": "resource",
    "title": "Science, sustainability and research",
    "category": "Technology & science",
    "course": "energy",
    "href": "/labs#future-research",
    "stages": [
      {
        "id": "resource-1",
        "title": "Starter: measure a baseline",
        "concept": "Define units, comparable conditions and a measurable question before collecting observations.",
        "task": "Compare two fictional energy use scenarios.",
        "question": "Which baseline is useful?",
        "options": [
          "Different units without conversion",
          "Same units and stated assumptions",
          "No baseline"
        ],
        "answer": 1,
        "why": "Comparable units make results meaningful."
      },
      {
        "id": "resource-2",
        "title": "Applied: test a hypothesis",
        "concept": "Change one factor, record repeated trials and identify uncertainty. Simulations are not actual physical measurements.",
        "task": "Run three virtual trials and write what changed.",
        "question": "Unexpected result?",
        "options": [
          "Repeat and document",
          "Delete it",
          "Declare a universal law"
        ],
        "answer": 0,
        "why": "Unexpected results may reveal model limits."
      },
      {
        "id": "resource-3",
        "title": "Advanced: evaluate trade-offs",
        "concept": "Compare resource savings, quality, safety and cost under multiple scenarios. Real implementation needs qualified review.",
        "task": "Write a scenario report with baseline, limitation and a stop condition.",
        "question": "When can you claim real savings?",
        "options": [
          "From a virtual slider alone",
          "From the best hypothetical result",
          "After appropriate real measurements and validation"
        ],
        "answer": 2,
        "why": "Simulations support planning, not proof of real outcomes."
      }
    ]
  }
];
export const appliedKey="st-applied-pathways-v1";
export const marketKey="st-market-gap-v1";
export const evidenceChecks=["Repeated problem documented","Three alternatives compared","Buyer willingness or authorized pilot evidence","Costs and failure conditions checked"];
export const marketSources=[["MSME TEAM · digital market access","https://ramp.msme.gov.in/ramp/RAMP-initiative/msme-team-initiative/msme-team-initiative"],["ONDC seller network participants","https://ondc.org/pages/seller-network-participants.html"],["Marketplace fee example · Amazon India","https://sell.amazon.in/fees-and-pricing/"],["India consumer protection rules","https://consumeraffairs.gov.in/pages/consumer-protection-acts"],["Market research and competition · US SBA","https://www.sba.gov/counseling/plan-your-business/"]];
export function normalizeApplied(value){const set=new Set(Array.isArray(value)?value:[]);return appliedPrograms.flatMap(p=>{const done=[];for(const stage of p.stages){if(!set.has(stage.id))break;done.push(stage.id);}return done;});}
export function completeApplied(value,programId,stageId,answer,evidence){const progress=normalizeApplied(value),p=appliedPrograms.find(x=>x.id===programId),index=p?.stages.findIndex(x=>x.id===stageId)??-1;if(index<0||!Number.isInteger(answer)||answer<0||answer>2||typeof evidence!=="boolean")return {completed:false,correct:false,progress,reason:"Invalid practice"};if(p.stages.slice(0,index).some(x=>!progress.includes(x.id)))return {completed:false,correct:false,progress,reason:"Complete previous stage first"};const stage=p.stages[index],correct=answer===stage.answer,completed=correct&&evidence;return {completed,correct,reason:stage.why,progress:normalizeApplied(completed?[...progress,stageId]:progress)};}
export function normalizeGap(value){if(!value||typeof value!=="object"||Array.isArray(value))return {};return Object.fromEntries(opportunityLeads.flatMap(l=>{const a=value[l.id];return Array.isArray(a)?[[l.id,[...new Set(a.filter(x=>Number.isInteger(x)&&x>=0&&x<4))]]]:[];}));}
export function gapReadiness(checks){const n=Array.isArray(checks)?new Set(checks.filter(x=>Number.isInteger(x)&&x>=0&&x<4)).size:0;return {count:n,label:n===4?"Ready to review a bounded pilot":n>=2?"Research further":"Unvalidated research lead"};}
export function ecommerceModel(input){const fields=["price","cost","pack","shipping","feePct","ads","returnPct","returnLoss","fixed","orders"];if(!input||fields.some(k=>typeof input[k]!=="number"||!Number.isFinite(input[k])||input[k]<0||input[k]>1e7)||input.feePct>100||input.returnPct>100||!Number.isSafeInteger(input.orders))throw RangeError("Invalid assumptions");const {price,cost,pack,shipping,feePct,ads,returnPct,returnLoss,fixed,orders}=input;const retained=1-returnPct/100,keptContribution=price-cost-price*feePct/100;const contribution=retained*keptContribution-pack-shipping-ads-(1-retained)*returnLoss;const netRevenue=price*retained*orders;return {contribution,netRevenue,operatingResult:contribution*orders-fixed,breakEven:contribution>0?Math.ceil(fixed/contribution):null,margin:price*retained>0?contribution/(price*retained)*100:null};}
export function learningOverview(read){const safe=(key,fallback)=>{try{return JSON.parse(read(key)??JSON.stringify(fallback));}catch{return fallback;}};const core=normalizeProgress(safe("st-local-learning-v2",{})),applied=normalizeApplied(safe(appliedKey,[])),global=normalizeSkillProgress(safe("st-global-skills-v1",[])),projects=normalizeProjectProgress(safe("st-professional-projects-v1",[])),research=normalizeEvidence(safe("st-future-research-v1",[])),gaps=normalizeGap(safe(marketKey,{}));const nextCourse=courses.find(c=>(core[c.id]||[]).length>0&&(core[c.id]||[]).length<c.lessons.length)||courses.find(c=>(core[c.id]||[]).length<c.lessons.length);const nextProgram=appliedPrograms.find(p=>p.stages.some(x=>applied.includes(x.id))&&p.stages.some(x=>!applied.includes(x.id)))||appliedPrograms.find(p=>p.stages.some(x=>!applied.includes(x.id)));return {nextCourse:nextCourse?{title:nextCourse.title,href:"/course/"+nextCourse.id}:null,nextProgram:nextProgram?{title:nextProgram.title,href:"/courses?path="+nextProgram.id+"#applied-pathways",stage:nextProgram.stages.find(x=>!applied.includes(x.id)).title}:null,tracks:[{title:"Course checks",done:courses.reduce((n,c)=>n+(core[c.id]||[]).length,0),total:courses.reduce((n,c)=>n+c.lessons.length,0),href:"/courses"},{title:"Applied pathway stages",done:applied.length,total:appliedPrograms.reduce((n,p)=>n+p.stages.length,0),href:"/courses#applied-pathways"},{title:"Global skill levels",done:global.length,total:skillTracks.reduce((n,t)=>n+t.levels.length,0),href:"/skills"},{title:"Professional project self-reviews",done:projects.length,total:skillProjects.length,href:"/skills#project-lab"},{title:"Future research records",done:research.length,total:researchLabs.length,href:"/labs#future-research"},...["india","future","projects"].map((studio,i)=>({title:["India skill modules","Future world modules","Project studio modules"][i],done:normalizeStudioProgress(studio,safe("st-deep-studio-v1-"+studio,[])).length,total:selectStudioModules(studio).length,href:["/india-skills","/future","/missions"][i]+"#deep-studio"})),{title:"Opportunity leads self-reviewed",done:Object.values(gaps).filter(x=>gapReadiness(x).count===4).length,total:opportunityLeads.length,href:"/venture#market-gap"}]};}
