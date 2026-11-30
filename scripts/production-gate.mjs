// Fail closed, but allow Git-triggered production builds to await exact main CI.
import {pathToFileURL} from "node:url";
import {setTimeout as delay} from "node:timers/promises";
export function qualifyRun(body,sha){
 if(!Array.isArray(body?.workflow_runs))throw Error("Invalid CI response");
 const latest=body.workflow_runs.filter(r=>r.head_sha===sha&&r.head_branch==="main"&&r.event==="push").sort((a,b)=>b.run_number-a.run_number)[0];
 if(!latest||latest.status!=="completed")return "pending";
 return latest.conclusion==="success"?"qualified":"rejected";
}
export async function productionGate({env=process.env,request=fetch,clock=Date.now,sleep=delay,timeoutMs=18*60_000,pollMs=30_000,log=console.log}={}){
 if(env.VERCEL_ENV!=="production"){log("Preview/local build: production SHA gate not applicable.");return;}
 const sha=env.VERCEL_GIT_COMMIT_SHA;
 if(!sha||!/^[a-f0-9]{40}$/.test(sha)||env.VERCEL_GIT_COMMIT_REF!=="main")throw Error("Production requires a verified main-branch Git commit");
 const endpoint=new URL("https://api.github.com/repos/Neurolink-X/Smarterteens-frontend/actions/workflows/validate.yml/runs");
 endpoint.search=new URLSearchParams({head_sha:sha,event:"push",branch:"main",per_page:"10"}).toString();
 const deadline=clock()+timeoutMs;
 while(clock()<deadline){
  let response;
  try{response=await request(endpoint,{headers:{Accept:"application/vnd.github+json","User-Agent":"SmarterTeens-Release-Gate"},redirect:"error",signal:AbortSignal.timeout(Math.min(12000,Math.max(1,deadline-clock())))});}catch{log("CI lookup temporarily unavailable; retrying within release deadline.");}
  if(response?.ok){
   const state=qualifyRun(await response.json(),sha);
   if(state==="qualified"){log("Production commit qualified: "+sha.slice(0,12));return;}
   if(state==="rejected")throw Error("Exact main CI failed or was cancelled; production blocked.");
   log("Exact main CI pending; waiting without bypassing release gate.");
  }else if(response&&![429,500,502,503,504].includes(response.status)){
   // A 403 may indicate GitHub API rate limiting; other authentication failures fail closed.
   if(response.status!==403||response.headers.get("x-ratelimit-remaining")!=="0")throw Error("Cannot confirm CI qualification; production blocked (HTTP "+response.status+")");
   log("GitHub API rate limit; waiting within release deadline.");
  }
  let wait=pollMs;
  const retry=response?.headers?.get("retry-after");
  if(retry&&/^\d+$/.test(retry))wait=Math.max(wait,Number(retry)*1000);
  const reset=response?.headers?.get("x-ratelimit-reset");
  if(response?.headers?.get("x-ratelimit-remaining")==="0"&&reset&&/^\d+$/.test(reset))wait=Math.max(wait,Number(reset)*1000-clock());
  if(clock()>=deadline)break;
  await sleep(Math.min(wait,deadline-clock()));
 }
 throw Error("Exact main CI did not qualify within the release deadline; redeploy after successful CI.");
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)await productionGate();
