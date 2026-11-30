// Original fictional learning activities, not standardized tests or career predictions.
export const missions=[
 ["science","foundation","science","Fair experiment","Two paper bridges use different paper and folds. What should be changed to isolate the effect of folds?",["Keep paper and span identical","Change everything","Compare only appearance"],0,"Control other variables so results can be attributed to the fold.","Sketch two folds and record a prediction before comparing."],
 ["science","extension","energy","Engineering circuit","A virtual 6 V source and 3 Ω resistor are connected. What is current?",["18 A","2 A","0.5 A"],1,"Ohm's law I = V/R; 6/3 = 2 A.","Use the virtual circuit lab; never wire mains equipment."],
 ["science","extension","science","Concentration model","A virtual 100 mL solution at 20% concentration receives 100 mL water. What is the resulting concentration?",["40%","20%","10%"],2,"Solute amount stays constant while modeled volume doubles.","Repeat the virtual dilution experiment and explain the assumption."],
 ["business","foundation","money","Customer discovery","Which evidence is strongest before starting a notebook business?",["Friends praise the logo","Five fictional buyers describe a repeated problem","A large follower count"],1,"Past behavior and repeated problems provide stronger evidence than compliments.","Draft a problem statement and two competing solutions."],
 ["business","extension","money","Break-even thinking","Fixed cost ₹120; sale price ₹30; variable cost ₹20. How many sales cover fixed cost?",["12","4","6"],0,"Each sale contributes ₹10; 120/10 = 12.","Change the price and cost in the shop simulator and compare outcomes."],
 ["business","extension","communication","Ethical marketing","A fictional ad promises a guaranteed result without evidence. What should change?",["Increase the promise","Hide limitations","Replace the claim with evidence and clear limits"],2,"Marketing should communicate supported benefits and disclose relevant limitations.","Write two truthful value propositions and a feedback question."],
 ["career","foundation","design","Choose a profession to explore","An accessible timetable is difficult to read. What would a designer do first?",["Understand users and their needs","Choose random colors","Ignore feedback"],0,"Design begins with understanding users, then prototyping and testing.","Sketch an accessible timetable; explain contrast and readability."],
 ["career","extension","science","Health profession communication","A fictional patient is confused by instructions. What is a safe communication task?",["Give an independent diagnosis","Listen and ask a qualified professional to clarify","Recommend a treatment"],1,"Clear communication and scope boundaries matter in health professions.","Role-play respectful listening without diagnosing or treating."],
 ["career","extension","data","Compare career roles","A scientist and data analyst both encounter an outlier. What is a useful shared task?",["Delete it immediately","Assume fraud","Check data quality and document uncertainty"],2,"Outliers may be errors or meaningful observations; investigate before concluding.","Compare daily responsibilities of engineer, designer, scientist, and analyst."],
 ["technology","foundation","algorithms","Debug a threshold","A program should accept scores at least 50 but uses score > 50. Which test set finds the bug?",["80 only","49, 50, 51","100 only"],1,"Boundary tests reveal the incorrect exclusion of 50.","Write corrected pseudocode using >= and expected results."],
 ["technology","extension","web","Sensor and robot logic","A virtual robot loses its distance sensor reading. What should its controller do?",["Stop and request review","Continue at full speed","Assume a clear path"],0,"A missing safety input requires a safe fallback.","Sketch trigger, condition, action and failure path; no hardware control."],
 ["technology","extension","ai","AI verification","An AI gives a deadline without a source. Which evidence is best?",["Its confidence","A forwarded message","The current original notice"],2,"Verify the original source and date rather than relying on generated text.","Write a claim, source, date and uncertainty record."],
 ["communication","foundation","communication","Spoken English","Which sentence clearly requests clarification?",["You never explain anything","Could you clarify the deadline, please?","Whatever"],1,"A specific polite request makes the next step clear.","Speak the sentence aloud, then ask and answer a fictional follow-up."],
 ["communication","extension","communication","Leadership","Two team members disagree about a deadline. What is the most constructive first step?",["Compare constraints and agree on a next step","Blame one person","Ignore both"],0,"Listening and evidence help a team choose a workable plan.","Role-play a two-minute team discussion."],
 ["communication","extension","communication","Negotiation","Two clubs want the same room. Which response looks for mutual benefit?",["Demand exclusive use","Cancel both clubs","Compare schedules and propose shared time slots"],2,"Negotiation can address both groups' interests rather than just positions.","Write a proposed schedule and one alternative."]
].map(([group,level,course,title,question,options,answer,why,task],i)=>({id:"practice-"+(i+1),group,level,course,title,question,options,answer,why,task}));
export const groups=["science","business","career","technology","communication"];
export function recommendMission(group,history){
 if(!groups.includes(group))throw new RangeError("Unknown track");
 const track=missions.filter(m=>m.group===group);
 const h=history&&typeof history==="object"&&!Array.isArray(history)?history:{};
 return track.find(m=>m.level==="foundation"&&h[m.id]!==true)||track.find(m=>h[m.id]!==true)||null;
}
export function recordMission(history,id,answer){
 const m=missions.find(x=>x.id===id);if(!m||!Number.isInteger(answer)||answer<0||answer>=m.options.length)throw new RangeError("Invalid practice answer");
 const clean=Object.fromEntries(missions.filter(x=>history?.[x.id]===true).map(x=>[x.id,true]));
 const correct=answer===m.answer;return {correct,history:correct?{...clean,[id]:true}:clean,why:m.why};
}
export function robotDecision(distance,valid,threshold){
 if(!Number.isInteger(distance)||distance<0||distance>100||!Number.isInteger(threshold)||threshold<1||threshold>100||typeof valid!=="boolean")throw new RangeError("Invalid virtual sensor");
 return !valid?"Review required":distance<=threshold?"Stop":"Move in simulation";
}

export const adaptiveKey="st-adaptive-practice-v1";
export function normalizeAdaptive(v){
 if(!v||typeof v!=="object"||Array.isArray(v))return {};
 return Object.fromEntries(missions.flatMap(m=>{const x=v[m.id];if(!x||!Number.isSafeInteger(x.attempts)||x.attempts<1||x.attempts>10000||!Number.isSafeInteger(x.correct)||x.correct<0||x.correct>x.attempts||!Number.isSafeInteger(x.last)||x.last<0||x.last>8640000000000000||typeof x.lastCorrect!=="boolean"||(x.lastCorrect&&x.correct===0)||(!x.lastCorrect&&x.correct===x.attempts))return [];return [[m.id,{attempts:x.attempts,correct:x.correct,last:x.last,lastCorrect:x.lastCorrect}]];}));
}
export function adaptiveAnswer(v,id,answer,now){
 const result=recordMission({},id,answer);if(!Number.isSafeInteger(now)||now<0||now>8640000000000000)throw new RangeError("Invalid timestamp");
 const next=normalizeAdaptive(v),old=next[id];const attempts=old?.attempts||0,correct=old?.correct||0;
 next[id]={attempts:Math.min(10000,attempts+1),correct:Math.min(9999,correct+(result.correct?1:0)),last:now,lastCorrect:result.correct};
 if(result.correct&&next[id].correct===0)next[id].correct=1;
 if(!result.correct&&next[id].correct>=next[id].attempts)next[id].correct=next[id].attempts-1;
 return {history:next,correct:result.correct,why:result.why};
}
export function adaptiveNext(group,v,now){
 if(!groups.includes(group)||!Number.isSafeInteger(now)||now<0)throw new RangeError("Invalid recommendation");
 const h=normalizeAdaptive(v),track=missions.filter(m=>m.group===group);
 const incomplete=track.find(m=>!h[m.id]?.correct);
 if(incomplete)return {mission:incomplete,reason:h[incomplete.id]?"Retry after reviewing the explanation":"New activity"};
 const due=track.filter(m=>!h[m.id].lastCorrect||now-h[m.id].last>=86400000*(h[m.id].correct>=3?7:1)).sort((a,b)=>h[a.id].last-h[b.id].last)[0];
 return due?{mission:due,reason:"Review to reinforce recall"}:null;
}
