import {readSmallJson} from "../../../../../lib/http.mjs";
import {buildPaper} from "../../../../../lib/paper-builder.mjs";
import {record,json,apiFailure} from "../../../../../lib/server/api-contract";
export const runtime="nodejs";
export async function POST(request:Request):Promise<Response>{try{const b=record(await readSmallJson(request));if(!Array.isArray(b.courses)||!b.courses.every(x=>typeof x==="string")||typeof b.count!=="number")throw new RangeError("Invalid paper settings");return json({questions:buildPaper(b.courses,b.count)});}catch(e){return apiFailure(e,"Paper unavailable");}}
