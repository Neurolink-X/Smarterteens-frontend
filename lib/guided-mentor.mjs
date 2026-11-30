import {courseById} from "./courses.mjs";
import {knowledge} from "./knowledge-hub.mjs";
const modes=["concept","hint","practice","explain"];
export function mentorResponse(courseId,lessonId,mode){
 const c=typeof courseId==="string"&&courseById(courseId),l=c&&c.lessons.find(x=>x.id===lessonId);
 if(!l||!modes.includes(mode))throw new RangeError("Unknown lesson or mode");
 const source=knowledge.find(x=>x.course===c.id);
 const text=mode==="concept"?l.text:mode==="hint"?(l.example||"Review this concept: "+l.text)+" Identify the key relationship before choosing an answer.":mode==="practice"?(l.activity||"Try this question independently: "+l.question):l.why;
 return {mode,lesson:l.title,text,question:mode==="practice"?l.question:null,courseId:c.id,lessonId:l.id,source:source?{publisher:source.publisher,url:source.url}:null,engine:"curated-guidance"};
}
