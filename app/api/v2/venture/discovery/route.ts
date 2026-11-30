import {readDiscovery} from "../../../../../lib/server/venture-discovery-store.mjs";
export const runtime="nodejs";
export const dynamic="force-dynamic";
export async function GET(){try{const data=await readDiscovery();return Response.json(data,{headers:{"Cache-Control":data.status==="available"&&data.records.length?"public, s-maxage=300, stale-while-revalidate=300":"no-store"}});}catch{return Response.json({status:"archive_unavailable",lastRun:null,records:[]},{headers:{"Cache-Control":"no-store"}});}}
