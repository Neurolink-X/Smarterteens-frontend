import {courseById} from "./courses.mjs";
export const evidenceFields=["goal","method","result","reflection"];
export function validateEvidence(v){
 if(!v||typeof v!=="object"||Array.isArray(v)||typeof v.course!=="string"||!courseById(v.course))throw new RangeError("Choose a project");
 const out={course:v.course};for(const k of evidenceFields){if(typeof v[k]!=="string"||v[k].trim().length<3||v[k].length>500)throw new RangeError("Complete each evidence field (3–500 characters)");out[k]=v[k].trim();}return out;
}
export function normalizePortfolio(input){if(!Array.isArray(input))return [];const found=new Map();for(const v of input.slice(0,100)){try{const x=validateEvidence(v);found.set(x.course,x);}catch{}}return [...found.values()];}
export function saveEvidence(input,v){const x=validateEvidence(v);return [...normalizePortfolio(input).filter(p=>p.course!==x.course),x];}
