import {getUser,requestDb,reply,handleError} from "../../../../lib/pilot-server.mjs";
import {readSmallJson} from "../../../../lib/http.mjs";
import {sameOrigin} from "../../../../lib/workspace.mjs";
import {seriesAction} from "../../../../lib/test-series.mjs";
export const runtime="nodejs";
async function call(token:string,input:unknown){return requestDb("/rest/v1/rpc/st_test_series_action",{token,method:"POST",body:{input}});}
export async function GET(req:Request){try{const {token}=await getUser();const mode=new URL(req.url).searchParams.get("mode");return reply(await call(token,{action:mode==="admin"?"admin_list":"list"}));}catch(e){return handleError(e);}}
export async function POST(req:Request){if(!sameOrigin(req))return reply({error:"Origin not permitted"},403);try{const {token}=await getUser();return reply(await call(token,seriesAction(await readSmallJson(req))));}catch(e){return handleError(e);}}
