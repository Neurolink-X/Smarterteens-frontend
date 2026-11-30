import {courseById} from "./courses.mjs";
import {knowledge} from "./knowledge-hub.mjs";
const modes=["concept","hint","practice","explain"];
export function mentorResponse(courseId,lessonId,mode){
 const c=typeof courseId==="string"&&courseById(courseId),l=c&&c.lessons.find(x=>x.id===lessonId);
 if(!l||!modes.includes(mode))throw new RangeError("Unknown lesson or mode");
 const source=knowledge.find(x=>x.course===c.id);
 const text=mode==="concept"?[l.text,l.example&&"Worked example: "+l.example].filter(Boolean).join("\n\n"):mode==="hint"?"Identify the relevant quantities or claim, choose a method, then check the result. "+(l.example?"Compare this analogous example: "+l.example:l.text):mode==="practice"?(l.activity||"Try this question independently: "+l.question):l.why;
 return {mode,lesson:l.title,text,question:mode==="practice"?l.question:null,courseId:c.id,lessonId:l.id,source:source?{publisher:source.publisher,url:source.url}:null,engine:"curated-guidance"};
}
