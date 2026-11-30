import {knowledgeSearch} from "../../../../../lib/knowledge-hub.mjs";
import {json,apiFailure} from "../../../../../lib/server/api-contract";
export function GET(req:Request){try{const q=new URL(req.url).searchParams;return json({items:knowledgeSearch(q.get("subject")||"",q.get("q")||""),version:1});}catch(e){return apiFailure(e,"Knowledge unavailable");}}
