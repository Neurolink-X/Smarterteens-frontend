import {unstable_cache} from "next/cache";
import {RESEARCH_CACHE_SECONDS} from "../../../../../lib/research-cadence.mjs";
import {fetchPapers,paperTopics} from "../../../../../lib/research-papers.mjs";
import {readDiscovery} from "../../../../../lib/server/venture-discovery-store.mjs";
import {fetchDiscovery,opportunityGuide} from "../../../../../lib/venture-discovery.mjs";
export const runtime="nodejs";
export const dynamic="force-dynamic";
export const maxDuration=30;
// Explicit read-only source check, fixed allowlist, shared cache even on empty results.
const sourceSnapshot=unstable_cache(async()=>{const run=await fetchDiscovery();return {checkedAt:run.checked_at,sources:run.sources,records:run.rows.flatMap(row=>{const guide=opportunityGuide(row.category);return guide?[{...row,...guide}]:[];})};},["venture-public-source-snapshot-v2"],{revalidate:RESEARCH_CACHE_SECONDS});
const papers=unstable_cache(async(topic:string)=>({records:await fetchPapers(topic),checkedAt:new Date().toISOString()}),["venture-papers-v3"],{revalidate:RESEARCH_CACHE_SECONDS});
export async function GET(req:Request){const topic=new URL(req.url).searchParams.get("papers");if(topic!==null){if(!Object.hasOwn(paperTopics,topic))return Response.json({error:"Unknown research sector"},{status:400});try{return Response.json({...await papers(topic),source:"Crossref"},{headers:{"Cache-Control":"public, max-age=300, s-maxage=3600"}});}catch{return Response.json({error:"Research source unavailable"},{status:503,headers:{"Cache-Control":"no-store"}});}}if(new URL(req.url).searchParams.get("snapshot")==="1"){try{const snapshot=await sourceSnapshot();return Response.json({status:"source_snapshot",lastRun:null,...snapshot},{headers:{"Cache-Control":"public, max-age=300, s-maxage=3600, stale-while-revalidate=3600"}});}catch{return Response.json({status:"snapshot_unavailable",lastRun:null,records:[]},{headers:{"Cache-Control":"no-store"}});}}try{const data=await readDiscovery();return Response.json(data,{headers:{"Cache-Control":data.status==="available"&&data.records.length?"public, max-age=300, s-maxage=3600, stale-while-revalidate=3600":"no-store"}});}catch{return Response.json({status:"archive_unavailable",lastRun:null,records:[]},{headers:{"Cache-Control":"no-store"}});}}
