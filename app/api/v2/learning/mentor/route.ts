import {mentorResponse} from "../../../../../lib/guided-mentor.mjs";
import {readSmallJson} from "../../../../../lib/http.mjs";
import {record,text,json,apiFailure} from "../../../../../lib/server/api-contract";
export async function POST(req:Request){try{const b=record(await readSmallJson(req));if(Object.keys(b).some(k=>!["course","lesson","mode"].includes(k)))throw new RangeError("Unsupported field");return json(mentorResponse(text(b.course,80),text(b.lesson,80),text(b.mode,20)));}catch(e){return apiFailure(e,"Guidance unavailable");}}
