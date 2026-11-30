import {courseById} from "./courses.mjs";
import {knowledge} from "./knowledge-hub.mjs";
const modes=["concept","hint","practice","explain"];
export function mentorResponse(courseId,lessonId,mode){
 const c=typeof courseId==="string"&&courseById(courseId),l=c&&c.lessons.find(x=>x.id===lessonId);
 if(!l||!modes.includes(mode))throw new RangeError("Unknown lesson or mode");
 const source=knowledge.find(x=>x.course===c.id);
 const text=mode==="concept"?[l.text,l.example&&"Worked example: "+l.example].filter(Boolean).join("\n\n"):mode==="hint"?"Identify the relevant quantities or claim, choose a method, then check the result. "+(l.example?"Compare this analogous example: "+l.example:l.text):mode==="practice"?(l.activity||"Try this question independently: "+l.question):l.why;
 const steps=mode==="concept"?["Identify the main idea in one sentence.","Connect it to the worked example.","Close the notes and explain the idea in your own words."]:mode==="hint"?["Write what the question asks.","Identify what you already know and try one step.","Check the result before opening the explanation."]:mode==="practice"?["Try independently before checking.","Record your reasoning, not just the answer."]:["Compare your reasoning with the explanation.","Try a similar problem with different inputs."];return {mode,lesson:l.title,text,steps,example:mode==="concept"?l.example||null:null,activity:mode==="practice"?l.activity||null:null,question:mode==="practice"||mode==="hint"?l.question:null,courseId:c.id,lessonId:l.id,source:source?{publisher:source.publisher,url:source.url}:null,engine:"curated-guidance"};
}
