import {cronAuthorized,fetchDiscovery} from "../../../../../../lib/venture-discovery.mjs";
import {saveDiscovery} from "../../../../../../lib/server/venture-discovery-store.mjs";
export const runtime="nodejs";
export const dynamic="force-dynamic";
export const maxDuration=60;
export async function GET(req:Request){if(!cronAuthorized(req.headers.get("authorization"),process.env.CRON_SECRET))return Response.json({error:"Unauthorized"},{status:401,headers:{"Cache-Control":"no-store"}});if((!process.env.ST_VENTURE_WRITE_TOKEN&&!process.env.ST_VENTURE_SERVER_KEY)||!process.env.SUPABASE_URL)return Response.json({error:"Archive configuration required"},{status:503,headers:{"Cache-Control":"no-store"}});try{const result=await fetchDiscovery();const saved=await saveDiscovery(result);return Response.json({status:saved.status,accepted:result.rows.length,newRecords:saved.inserted,sources:result.sources},{status:saved.status==="all_sources_unavailable"?503:200,headers:{"Cache-Control":"no-store"}});}catch{return Response.json({error:"Refresh unavailable; previous records retained"},{status:503,headers:{"Cache-Control":"no-store"}});}}
