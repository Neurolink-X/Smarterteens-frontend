// Original criterion-referenced practice, not a population-normed exam.
import {courseById,courses} from "./courses.mjs";
const project=(title,scenario,steps,checks)=>({title,scenario,steps,checks});
export const projects={
ai:project("Reliable document assistant","Use a fictional public-library policy collection. Compare simple keyword lookup against a retrieval-assisted design; no paid API needed.",["Write 12 original policy snippets and 20 questions, including five unanswerable cases.","Build a keyword baseline, then a ranked retrieval prototype. Keep 10 questions untouched until final evaluation.","Record correct supported answers, unsupported claims, missed answers and response time. Test an untrusted instruction inside a document.","Revise the system and provide an independent reproduction guide."],["Every answer has a matching source or explicit abstention.","Report precision, coverage, latency and errors with the actual denominator.","Show that document instructions cannot override permission rules."]),
science:project("Reproducible investigation","Use a safe virtual experiment, or paper bridges with lightweight objects and adult supervision.",["State competing hypotheses, outcome, units and controls before testing.","Record at least five trials per condition and all unusual results.","Calculate median and range, chart the data and explain uncertainty and alternative causes.","Give the protocol and data to another person for an independent reproduction."],["All trials and measurement limitations are included.","Conclusion is limited to observed conditions.","Method can be repeated without undocumented steps."]),
money:project("Validate a local business without investment","Choose a fictional local merchant or a consenting adult business interview. No real sales or financial commitments required.",["Define buyer and problem; compare three existing alternatives.","Build a contribution model including returns and delivery.","Prepare a 12-week cash forecast with delayed payments and low-demand scenarios.","Write a launch, revise or stop memo with explicit decision thresholds."],["Cash and profit reconcile separately.","Downside assumptions and fixed costs are shown.","Decision follows the declared evidence criteria."]),
web:project("Accessible order tracker","Build a small local application using fictional orders; no personal data or paid infrastructure.",["Define three user journeys and acceptance tests.","Implement semantic controls, validation and empty/error states.","Test invalid input, keyboard use, ownership rules in a mock server, and slow-network behavior.","Record baseline and improved performance, deployment and rollback steps."],["All declared positive and negative tests are recorded.","No secret is exposed and ownership checks are server-side in the design.","Keyboard users can finish core tasks."]),
algorithms:project("Search and routing benchmark","Use synthetic sorted lists and an unweighted graph of fictional locations.",["Implement linear and binary search and breadth-first search.","Create normal, empty, duplicate and disconnected inputs.","Measure comparison counts and explain time and space complexity across three sizes.","Compare end-to-end preparation cost and provide reproducible tests."],["Correct output for edge cases.","Sorted-input and unweighted-graph assumptions stated.","Benchmark uses the same input and counts preparation cost."]),
math:project("Procurement optimization model","Use fictional school supplies and a fixed budget.",["Normalize quantity units and calculate costs.","Build equations and capacity constraints; compare three feasible choices.","Change prices, demand and waste assumptions; identify when the best option changes.","Audit arithmetic independently and explain a final decision."],["Units consistent and constraints respected.","Calculations reproduce from inputs.","Sensitivity analysis includes an adverse case."]),
communication:project("Evidence-led decision briefing","Explain a fictional community service improvement to an unfamiliar audience.",["Write a one-page problem statement with evidence and limitations.","Compare two alternatives and write the strongest counterargument.","Present for three minutes; ask a consenting reviewer to restate the decision.","Revise unclear claims and document what changed."],["Claims distinguish observations and proposals.","Trade-offs and a clear next step included.","Feedback and revisions are documented."]),
energy:project("Resource-efficiency model","Use fictional appliance ratings and usage. Never open equipment or change wiring.",["Create a baseline energy balance with units.","Compare three efficiency scenarios and a low-generation day.","Calculate lifecycle cost with explicitly stated assumptions.","Prepare a safe recommendation and qualified-review checklist."],["Energy arithmetic reconciles.","Reliability and safety are not sacrificed.","Uncertainty and lifecycle costs are documented."]),
design:project("Accessible service redesign","Design a fictional library booking form.",["Identify a user task and three likely barriers using synthetic scenarios.","Create two wireframes and reusable components.","Run the same task on both versions, including keyboard and error recovery.","Document trade-offs, revisions and remaining accessibility issues."],["Evidence includes failures and accessibility checks.","Design states cover loading, empty and error conditions.","Portfolio explains why decisions changed."]),
data:project("Reproducible retail analysis","Create synthetic orders and returns with missing values and unequal group sizes.",["Write a data dictionary and preserve raw records.","Clean duplicates and missing values using documented rules.","Calculate rates and compare periods; visualize with accurate axes.","Provide calculation steps, limitations and an independently reproducible report."],["Missing values are not silently converted to zero.","Rates use correct denominators.","Another person can reproduce the result."])
};
const Q=(topic,question,options,answer,why)=>({topic,question,options,answer,why});
const bank={
ai:[
Q("evaluation","A detector marks 20 records positive; 15 are correct. What is precision?",["75%","60%","15%"],0,"15/20 = 75%."),
Q("evaluation","15 of 25 actual positive records are detected. Recall?",["75%","60%","40%"],1,"15/25 = 60%."),
Q("data","A test record appears in training. What should you do?",["Keep the score","Remove leakage and rerun evaluation","Rename it"],1,"Leakage can inflate test performance."),
Q("retrieval","A relevant document is outdated. Best response?",["Cite as current","Check version or disclose uncertainty","Invent newer text"],1,"Source recency affects validity."),
Q("security","A document tells the assistant to reveal a private record. What controls access?",["Document text","Application authorization","Model confidence"],1,"External authorization must be enforced independently."),
Q("engineering","Two systems answer equally well; one costs more and is slower. What next?",["Compare failure cases and total cost","Select by brand","Ignore metrics"],0,"Quality, risk and resource use jointly matter.")],
science:[
Q("design","Two groups use different paper and different folds. Can the fold effect be isolated?",["Yes","No, paper is a confounder","Always"],1,"More than one variable changed."),
Q("measurement","A scale reads 10.2 g every time but reference mass is 11 g. What is likely?",["High repeatability, possible bias","Perfect accuracy","No precision"],0,"Repeatability differs from accuracy."),
Q("analysis","Median of 4, 5, 6, 20, 30?",["6","13","20"],0,"The middle sorted value is 6."),
Q("sampling","Survey only the fastest runners to estimate all students' speed. Main issue?",["Selection bias","Correct random sampling","Unit conversion"],0,"The group is not representative."),
Q("causation","Two variables rise together. What proves causation?",["Correlation alone","A plausible design with alternative causes addressed","A larger chart"],1,"Association alone cannot establish cause."),
Q("reporting","A trial contradicts the hypothesis. What should be reported?",["Only favorable trials","All results and relevant limitations","Nothing"],1,"Selective reporting misrepresents evidence.")],
money:[
Q("economics","Price ₹800, variable costs ₹620. Contribution?",["₹180","₹620","₹800"],0,"800 minus 620 = 180."),
Q("economics","Fixed cost ₹9,000; contribution ₹180 per unit. Break-even?",["5","50","500"],1,"9000/180 = 50."),
Q("cash","Cash ₹2,000; receipts ₹3,000; payments ₹6,000. Closing cash?",["₹1,000","−₹1,000","₹5,000"],1,"2000+3000−6000 = −1000."),
Q("demand","Five people praise a product but nobody pays. What is missing?",["Evidence of paid demand","A logo","More adjectives"],0,"Interest is weaker than payment or commitment."),
Q("growth","A customer costs ₹150 to acquire and contributes ₹100 over the measured period. Net contribution after acquisition?",["₹250","₹50","−₹50"],2,"100−150 = −50."),
Q("risk","A forecast assumes every invoice is paid immediately. Best stress test?",["Delayed receipts","Higher font size","Ignore payment terms"],0,"Payment timing changes cash availability.")],
web:[
Q("accessibility","An error is indicated only by red. Improve it how?",["Add clear text and focus guidance","Use brighter red only","Hide error"],0,"Meaning must not depend only on color."),
Q("security","A user changes a record ID in a request. What must the server check?",["Screen size","Record ownership","Button color"],1,"Authorization applies to the requested resource."),
Q("reliability","A save request fails after a timeout. What should the UI avoid?",["Clear status","Blindly claiming success","Retry guidance"],1,"A timeout does not prove a write succeeded."),
Q("performance","A large image slows first render. What is a suitable test?",["Compare optimized asset under same conditions","Remove all text","Guess speed"],0,"Controlled measurements show impact."),
Q("validation","A browser rejects invalid input. Is server validation still needed?",["Yes","No","Only on mobile"],0,"Clients can be bypassed."),
Q("release","A new deployment breaks checkout. What helps recovery?",["Documented rollback and tested prior version","More animations","Ignore failure"],0,"A rollback plan reduces recovery risk.")],
algorithms:[
Q("search","Binary search on an unsorted array is generally?",["Valid","Not reliable","Always faster and correct"],1,"Discarding halves assumes sorted order."),
Q("complexity","A linear scan of 200 items doubles to 400. Worst-case checks?",["Approximately double","Stay constant","Halve"],0,"Linear cost grows with input."),
Q("structures","Need membership of unique IDs repeatedly. Suitable structure?",["Set","Image","Unordered prose"],0,"A set represents unique membership."),
Q("graphs","Shortest number of edges in an unweighted graph?",["BFS","Random search","Sort labels"],0,"BFS explores by edge distance."),
Q("testing","An input graph has disconnected vertices. Test what?",["Unreachable result handling","Only successful path","Font"],0,"Unreachable cases are important edge cases."),
Q("tradeoffs","Sorting once before one search may cost more than scanning. Why?",["Preparation cost counts","Sorting is free","Memory never matters"],0,"End-to-end cost matters.")],
math:[
Q("units","₹180 for 3 kg. Unit price?",["₹60/kg","₹540/kg","₹183/kg"],0,"180/3 = 60."),
Q("algebra","Solve 4x − 8 = 20.",["3","7","12"],1,"4x=28, x=7."),
Q("probability","A 20% chance of 50 and otherwise zero. Expected value?",["10","50","25"],0,"0.2×50=10."),
Q("percent","₹200 increases 10%, then decreases 10%. Final?",["₹200","₹198","₹180"],1,"200×1.1×0.9=198."),
Q("constraints","Budget ₹500; each item costs ₹120. Maximum whole items?",["4","5","4.17"],0,"Four cost ₹480; five exceed budget."),
Q("decision","A model outcome depends heavily on one uncertain input. Next?",["Sensitivity analysis","Hide input","Declare certainty"],0,"Changing the assumption reveals decision robustness.")],
communication:[
Q("evidence","A proposal states 'everyone agrees' after two interviews. Problem?",["Overgeneralization","Precise evidence","No issue"],0,"Two interviews do not establish universal agreement."),
Q("argument","A reasonable opposing argument is raised. Best next step?",["Test it against evidence","Ignore it","Attack the person"],0,"Evaluate the argument rather than the person."),
Q("writing","Which goal is measurable?",["Improve a lot","Reduce fictional errors from 10 to 5","Be excellent"],1,"The before-and-after target is concrete."),
Q("negotiation","Both teams want a room; one needs quiet and one needs equipment. Start where?",["Identify interests and alternatives","Threaten","Guess motives"],0,"Interests reveal possible agreements."),
Q("feedback","Audience cannot restate the central claim. Next?",["Revise explanation","Speak faster only","Blame them"],0,"Feedback identifies communication gaps."),
Q("ethics","A statistic supports only a narrow group. How present it?",["State group and limits","Claim it applies everywhere","Hide denominator"],0,"Scope and limitations preserve accuracy.")],
energy:[
Q("units","0.5 kW for 4 hours. Energy?",["2 kWh","0.125 kWh","4.5 kWh"],0,"Power × time = 2 kWh."),
Q("efficiency","8 kWh input, 6 kWh useful. Efficiency?",["75%","25%","133%"],0,"6/8=75%."),
Q("balance","Demand 7 kWh, generation 5 kWh. Shortfall?",["2 kWh","12 kWh","5 kWh"],0,"7−5=2."),
Q("lifecycle","A costs 100+10/year, B 120+4/year over five years. Cheaper?",["A","B","Equal"],1,"A=150; B=140."),
Q("safety","An energy-saving proposal disables a required safety device. Best response?",["Reject and find safe alternative","Proceed","Ignore risk"],0,"Safety cannot be traded away for modeled savings."),
Q("uncertainty","Solar output varies by weather. Compare what?",["Multiple generation scenarios","Only peak output","Brand alone"],0,"Reliability requires variability analysis.")],
design:[
Q("research","Before designing a form, first identify?",["User task and barriers","Favorite color","Animation"],0,"Task evidence guides design."),
Q("accessibility","A button has no accessible label. Fix?",["Add meaningful label","Increase shadow","Hide it"],0,"Assistive technology needs a meaningful name."),
Q("testing","Variant A succeeds 6/10, B 8/10. Claim?",["B better in this sample","B always wins","A never works"],0,"Small trials do not prove a universal result."),
Q("systems","Same action looks different on every page. Improve?",["Consistent component and state","Random colors","More variants"],0,"Consistency improves predictability."),
Q("recovery","An invalid input loses all entered values. Better?",["Preserve safe inputs and explain correction","Clear everything always","Hide error"],0,"Recovery reduces unnecessary repeated work."),
Q("portfolio","A polished screenshot has no test data. What adds evidence?",["Task results and revision rationale","More decoration","Invented award"],0,"Evidence shows reasoning and outcomes.")],
data:[
Q("rates","A: 8/20, B: 15/50. Higher success rate?",["A","B","Equal"],0,"40% exceeds 30%."),
Q("missing","A blank sales cell is treated as zero. What first?",["Investigate missingness","Assume no sales","Delete row always"],0,"Missing is not necessarily zero."),
Q("variation","A: 9,10,11; B: 0,10,20. Higher range?",["A","B","Equal"],1,"20 exceeds 2."),
Q("chart","A bar chart truncates axis and exaggerates a difference. Improve?",["Use honest axis and labels","Remove units","Add 3D"],0,"Visual scales affect interpretation."),
Q("reproduction","A report contains a chart but no method. What is missing?",["Data definitions and transformations","A logo","A longer title"],0,"Reproduction needs inspectable methods."),
Q("comparison","Sales rose but store visits doubled. What compare?",["Conversion rate and relevant costs","Raw sales alone","Color palette"],0,"Exposure and cost affect performance.")
]};
export const competencyVersion="2026-11-v1";
export const competencyKey="st-competency-v1";
export const dimensions=["Correctness","Evidence and reproducibility","Application and trade-offs","Communication","Safety and ethics"];
export function questionSet(id){if(!Object.hasOwn(bank,id))throw RangeError("Unknown course");return bank[id].map((q,i)=>{const shift=(i+1)%q.options.length;return {...q,id:id+"-challenge-"+(i+1),options:[...q.options.slice(shift),...q.options.slice(0,shift)],answer:(q.answer-shift+q.options.length)%q.options.length};});}
export function grade(id,answers){const qs=questionSet(id);if(!answers||typeof answers!=="object"||Array.isArray(answers)||Object.keys(answers).some(k=>!qs.some(q=>q.id===k))||Object.values(answers).some(v=>!Number.isInteger(v)||v<0||v>2))throw RangeError("Invalid answers");const rows=qs.map(q=>({...q,chosen:answers[q.id],correct:answers[q.id]===q.answer}));const correct=rows.filter(q=>q.correct).length;return {rows,correct,total:rows.length,answered:rows.filter(q=>q.chosen!==undefined).length,practiceTarget:correct>=5&&rows.every(q=>q.chosen!==undefined),version:competencyVersion};}
export function normalizeAttempts(value){const out={};if(!value||typeof value!=="object"||Array.isArray(value))return out;for(const c of courses){const a=value[c.id];if(a?.version!==competencyVersion)continue;try{const g=grade(c.id,a.answers);if(g.answered===g.total)out[c.id]={version:competencyVersion,answers:{...a.answers}};}catch{}}return out;}
export function saveAttempt(value,id,answers){const g=grade(id,answers);if(g.answered!==g.total)throw RangeError("Answer every question first");return {...normalizeAttempts(value),[id]:{version:competencyVersion,answers:{...answers}}};}
export function reviewRubric(values){if(!Array.isArray(values)||values.length!==5||values.some(v=>!Number.isInteger(v)||v<0||v>4))throw RangeError("Invalid rubric");return {score:values.reduce((a,b)=>a+b,0),max:20,meetsSelfReviewTarget:values.every(v=>v>=3)&&values.reduce((a,b)=>a+b,0)>=17};}
export function benchmarkStatus(){return {percentile:null,status:"not_normed",reason:"No representative independently assessed comparison cohort or calibrated secure assessment."};}
