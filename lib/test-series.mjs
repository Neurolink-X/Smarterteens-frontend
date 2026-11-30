import {normalizeImported} from "./paper-import.mjs";
import {buildPaper} from "./paper-builder.mjs";
import {uuid} from "./workspace.mjs";
export const tiers=Object.freeze([{id:"free",name:"Free",limit:2,paid:false,summary:"Basic institute pilot and free practice series"},{id:"starter",name:"Starter",limit:20,paid:true,summary:"Paid series with verified offline fee records"},{id:"enterprise",name:"Enterprise",limit:null,paid:true,summary:"Institute branding, no fixed student, batch or series quota; fair-use and technical safeguards apply"}]);
const id=v=>{if(!uuid(v))throw new RangeError("Invalid identifier");return v};
const integer=(v,a,b)=>{if(!Number.isSafeInteger(v)||v<a||v>b)throw new RangeError("Invalid number");return v};
export function seriesAction(v){if(!v||typeof v!=="object"||Array.isArray(v))throw new RangeError("Invalid action");
 switch(v.action){
 case "analytics":return {action:"analytics"};
 case "create":{if(typeof v.title!=="string"||v.title.trim().length<3||v.title.trim().length>100)throw new RangeError("Invalid title");const count=integer(v.count,3,20),questions=v.importedQuestions!==undefined?(v.reviewed===true?normalizeImported(v.importedQuestions):(()=>{throw new RangeError("Educator review required")})()):buildPaper(v.courses,count);if(questions.length!==count)throw new RangeError("Not enough questions");if(v.importedQuestions===undefined&&v.reviewedIds!==undefined&&(!Array.isArray(v.reviewedIds)||v.reviewedIds.length!==count||questions.some((q,i)=>v.reviewedIds[i]!==q.id)))throw new RangeError("Question preview changed; review again");const duration=v.duration_minutes??0;if(duration!==0)integer(duration,5,240);return {action:v.action,title:v.title.trim(),batch:id(v.batch),fee:integer(v.fee,0,1000000),duration_minutes:duration,questions:questions.map(q=>({question:q.question,options:q.options,answer:q.answer,why:q.why}))};}
 case "publish":case "close":return {action:v.action,series:id(v.series)};
 case "open":case "invoice":return {action:v.action,series:id(v.series),learner:id(v.learner)};
 case "enroll":return {action:v.action,series:id(v.series),learner:id(v.learner),receipt:v.receipt?id(v.receipt):null};
 case "submit":if(!Array.isArray(v.answers)||v.answers.length<3||v.answers.length>20||v.answers.some(a=>!Number.isInteger(a)||a<0||a>3))throw new RangeError("Invalid answers");return {action:v.action,series:id(v.series),learner:id(v.learner),answers:v.answers};
 case "assign":if(!tiers.some(t=>t.id===v.tier))throw new RangeError("Invalid tier");return {action:v.action,institute:id(v.institute),tier:v.tier,revision:integer(v.revision,0,2147483646)};
 default:throw new RangeError("Unknown action");
 }
}
