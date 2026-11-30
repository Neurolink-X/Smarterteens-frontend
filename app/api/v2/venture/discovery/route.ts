import {unstable_cache} from "next/cache";
import {readDiscovery} from "../../../../../lib/server/venture-discovery-store.mjs";
import {fetchDiscovery,opportunityGuide} from "../../../../../lib/venture-discovery.mjs";
export const runtime="nodejs";
export const dynamic="force-dynamic";
export const maxDuration=30;
// Explicit read-only source check, fixed allowlist, shared cache even on empty results.
const sourceSnapshot=unstable_cache(async()=>{const run=await fetchDiscovery();return {checkedAt:run.checked_at,sources:run.sources,records:run.rows.flatMap(row=>{const guide=opportunityGuide(row.category);return guide?[{...row,...guide}]:[];})};},["venture-public-source-snapshot-v1"],{revalidate:900});
export async function GET(req:Request){if(new URL(req.url).searchParams.get("snapshot")==="1"){try{const snapshot=await sourceSnapshot();return Response.json({status:"source_snapshot",lastRun:null,...snapshot},{headers:{"Cache-Control":"public, s-maxage=300, stale-while-revalidate=300"}});}catch{return Response.json({status:"snapshot_unavailable",lastRun:null,records:[]},{headers:{"Cache-Control":"no-store"}});}}try{const data=await readDiscovery();return Response.json(data,{headers:{"Cache-Control":data.status==="available"&&data.records.length?"public, s-maxage=300, stale-while-revalidate=300":"no-store"}});}catch{return Response.json({status:"archive_unavailable",lastRun:null,records:[]},{headers:{"Cache-Control":"no-store"}});}}
