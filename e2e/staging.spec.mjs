import {test,expect} from "@playwright/test";
import {randomUUID} from "node:crypto";
import {databaseOrigin,isLocalQa} from "../lib/server/database-config.mjs";
const base="http://localhost:3000";
const required=["STAGING_SUPABASE_URL","STAGING_SUPABASE_PUBLISHABLE_KEY","STAGING_OWNER_A_EMAIL","STAGING_OWNER_A_PASSWORD","STAGING_OWNER_B_EMAIL","STAGING_OWNER_B_PASSWORD"];
function config(){
 for(const k of required)if(!process.env[k])throw new Error("Missing isolated staging configuration: "+k);
 const origin=databaseOrigin(process.env.STAGING_SUPABASE_URL);
 if(!isLocalQa()&&origin!=="https://"+process.env.STAGING_DB_REF+".supabase.co")throw new Error("Staging project identity mismatch");
 if(process.env.SUPABASE_URL!==process.env.STAGING_SUPABASE_URL||process.env.SUPABASE_PUBLISHABLE_KEY!==process.env.STAGING_SUPABASE_PUBLISHABLE_KEY)throw new Error("Application not configured against isolated staging");
 if(process.env.STAGING_OWNER_A_EMAIL===process.env.STAGING_OWNER_B_EMAIL)throw new Error("Two independent owners required");
 return {url:origin,key:process.env.STAGING_SUPABASE_PUBLISHABLE_KEY};
}
async function rawAuth(c,email,password){const r=await fetch(c.url+"/auth/v1/token?grant_type=password",{method:"POST",headers:{apikey:c.key,"Content-Type":"application/json"},body:JSON.stringify({email,password}),redirect:"error",signal:AbortSignal.timeout(10000)});expect(r.status,"Direct staging authentication").toBe(200);const s=await r.json();expect(Boolean(s.access_token&&s.user?.email_confirmed_at&&!s.user.is_anonymous)).toBe(true);return s;}
async function raw(c,token,table,query="",method="GET",body){return fetch(c.url+"/rest/v1/"+table+"?"+query,{method,headers:{apikey:c.key,Authorization:"Bearer "+token,Prefer:"return=representation",...(body?{"Content-Type":"application/json"}:{})},body:body?JSON.stringify(body):undefined,redirect:"error",signal:AbortSignal.timeout(10000)});}
const req=(page,method,data)=>page.request.fetch(base+"/api/v2/workspace",{method,headers:{Origin:base},...(data?{data}:{}),maxRedirects:0});
async function save(page,kind,record){const r=await req(page,"POST",{kind,record});expect(r.status(),kind+" create").toBe(201);return (await r.json()).record;}
async function login(page,email,password){await page.goto("/workspace");await page.getByLabel("Email",{exact:true}).fill(email);await page.getByLabel("Password",{exact:true}).fill(password);await page.getByRole("button",{name:"Sign in",exact:true}).click();await expect(page.getByRole("button",{name:"Sign out"})).toBeVisible({timeout:20000});const r=await req(page,"GET");expect(r.status()).toBe(200);expect(r.headers()["cache-control"]).toContain("no-store");const d=await r.json();expect(Boolean(d.institute?.id),"Preprovisioned synthetic institute").toBe(true);return d;}
test("two actual staging owners: browser → API → DB → UI, tenant and role boundaries",async({browser})=>{
 test.setTimeout(120000);const c=config();const [a,b]=await Promise.all([browser.newContext({baseURL:base}),browser.newContext({baseURL:base})]);
 const emailA=process.env.STAGING_OWNER_A_EMAIL,pwA=process.env.STAGING_OWNER_A_PASSWORD,emailB=process.env.STAGING_OWNER_B_EMAIL,pwB=process.env.STAGING_OWNER_B_PASSWORD;
 const code="QA-"+randomUUID().slice(0,12);
 try{
  const p=await a.newPage(),q=await b.newPage();const [ad,bd,authA,authB]=await Promise.all([login(p,emailA,pwA),login(q,emailB,pwB),rawAuth(c,emailA,pwA),rawAuth(c,emailB,pwB)]);
  const marker=await raw(c,authA.access_token,"st_qa_environment","id=eq.1");expect(marker.status,"Dedicated staging-only marker").toBe(200);expect(await marker.json()).toEqual([{id:1,purpose:"synthetic-staging-only"}]);
  expect(ad.institute.id).not.toBe(bd.institute.id);expect(ad.institute.owner_id).toBe(authA.user.id);expect(bd.institute.owner_id).toBe(authB.user.id);
  const form=p.locator("form").filter({has:p.getByRole("heading",{name:"Admission enquiry",exact:true})});
  await form.getByLabel("Synthetic enquiry code").fill(code);await form.getByLabel("Learning track").selectOption("class11");
  await form.getByRole("button",{name:"Save admission enquiry"}).click();await expect(p.getByText("Record saved.",{exact:true})).toBeVisible({timeout:20000});
  const getA=await req(p,"GET");expect(getA.status()).toBe(200);const admission=(await getA.json()).records.admission.find(x=>x.code===code);expect(Boolean(admission)).toBe(true);
  const direct=await raw(c,authA.access_token,"st_admissions","id=eq."+admission.id);expect(direct.status).toBe(200);expect((await direct.json()).map(x=>x.id)).toEqual([admission.id]);
  await p.locator("li").filter({hasText:code}).getByLabel("Status").selectOption("contacted");await expect(p.getByText("Admission status saved.")).toBeVisible({timeout:20000});
  const updated=await raw(c,authA.access_token,"st_admissions","id=eq."+admission.id);expect((await updated.json())[0].status).toBe("contacted");
  expect((await req(p,"PATCH",{kind:"admission",id:admission.id,expected:"new",status:"closed"})).status()).toBe(409);
  const other=await req(q,"GET");expect(other.status()).toBe(200);expect((await other.json()).records.admission.some(x=>x.id===admission.id)).toBe(false);
  expect((await req(q,"PATCH",{kind:"admission",id:admission.id,expected:"contacted",status:"closed"})).status()).toBe(409);
  const deniedRead=await raw(c,authB.access_token,"st_admissions","id=eq."+admission.id);expect(deniedRead.status).toBe(200);expect(await deniedRead.json()).toEqual([]);
  const deniedInsert=await raw(c,authB.access_token,"st_admissions","","POST",{institute_id:ad.institute.id,code:code+"-X",track:"class11"});expect([401,403]).toContain(deniedInsert.status);
  const deniedPatch=await raw(c,authB.access_token,"st_admissions","id=eq."+admission.id,"PATCH",{status:"closed"});expect(deniedPatch.status).toBe(200);expect(await deniedPatch.json()).toEqual([]);
  const batch=await save(p,"batch",{name:code,institute_id:bd.institute.id});expect(batch.institute_id).toBe(ad.institute.id);
  const learner=await save(p,"learner",{batch_id:batch.id,code});
  expect((await req(q,"POST",{kind:"learner",record:{batch_id:batch.id,code:code+"-B"}})).status()).toBe(409);
  const day=new Date().toISOString().slice(0,10);
  const attendance=await save(p,"attendance",{learner_id:learner.id,day,status:"present"});
  expect((await req(p,"POST",{kind:"attendance",record:{learner_id:learner.id,day,status:"present"}})).status()).toBe(409);
  const invoice=await save(p,"invoice",{learner_id:learner.id,description:code,amount_paise:12345,due_on:day});
  expect((await req(q,"POST",{kind:"receipt",record:{invoice_id:invoice.id,method:"cash"}})).status()).toBe(404);
  const receipt=await save(p,"receipt",{invoice_id:invoice.id,method:"cash",amount_paise:1});expect(receipt.amount_paise).toBe(12345);
  expect((await req(p,"POST",{kind:"receipt",record:{invoice_id:invoice.id,method:"cash"}})).status()).toBe(409);
  for(const [table,row] of [["st_batches",batch],["st_learners",learner],["st_attendance",attendance],["st_invoices",invoice],["st_receipts",receipt]]){
   const own=await raw(c,authA.access_token,table,"id=eq."+row.id);expect(own.status,table+" owner read").toBe(200);expect((await own.json()).map(x=>x.id)).toEqual([row.id]);
   const foreign=await raw(c,authB.access_token,table,"id=eq."+row.id);expect(foreign.status,table+" tenant RLS").toBe(200);expect(await foreign.json()).toEqual([]);
   const anonymous=await fetch(c.url+"/rest/v1/"+table+"?id=eq."+row.id,{headers:{apikey:c.key},redirect:"error",signal:AbortSignal.timeout(10000)});expect([401,403]).toContain(anonymous.status);
  }
  await p.reload();await expect(p.getByText(code+" · ₹123.45 · Recorded paid",{exact:false})).toBeVisible({timeout:20000});
  await p.getByRole("button",{name:"Sign out"}).click();await expect(p.getByRole("button",{name:"Sign in",exact:true})).toBeVisible();expect((await req(p,"GET")).status()).toBe(401);
 }finally{await a.close();await b.close();}
});

test("assigned member dashboards, direct RLS, revoked and cross-tenant access",async({browser})=>{
 test.setTimeout(120000);const c=config(),tenant=process.env.STAGING_TENANT_A,foreign=process.env.STAGING_TENANT_B;
 expect(Boolean(tenant&&foreign&&tenant!==foreign)).toBe(true);
 for(const [label,kinds,codes] of [["ADMIN",["batch","learner","attendance","admission","invoice","receipt"],["QA-ASSIGNED","QA-UNASSIGNED"]],["TEACHER",["batch","learner","attendance"],["QA-ASSIGNED"]],["FINANCE",["batch","learner","invoice","receipt"],["QA-ASSIGNED","QA-UNASSIGNED"]],["STUDENT",["learner","attendance"],["QA-ASSIGNED"]],["GUARDIAN",["learner","attendance"],["QA-ASSIGNED"]],["REVOKED",[],[]]]){
 const ctx=await browser.newContext({baseURL:base});try{
 const email=process.env["STAGING_"+label+"_EMAIL"],password=process.env["STAGING_"+label+"_PASSWORD"];expect(Boolean(email&&password)).toBe(true);
 const auth=await rawAuth(c,email,password);const page=await ctx.newPage();await page.goto("/portal");await page.getByLabel("Email",{exact:true}).fill(email);await page.getByLabel("Password",{exact:true}).fill(password);await page.getByRole("button",{name:"Sign in",exact:true}).click();await expect(page.getByRole("button",{name:"Sign out"})).toBeVisible();
 const choices=await page.request.get(base+"/api/v2/portal");expect(choices.status()).toBe(200);
 const list=(await choices.json()).memberships;expect(list.map(x=>x.institute_id)).toEqual(label==="REVOKED"?[]:[tenant]);
 expect((await page.request.get(base+"/api/v2/portal?institute="+foreign)).status()).toBe(403);
 expect((await page.request.get(base+"/api/v2/portal?institute="+foreign+"&kind=learner&offset=100")).status()).toBe(403);
 const r=await page.request.get(base+"/api/v2/portal?institute="+tenant);
 if(label==="REVOKED"){expect(r.status()).toBe(403);await expect(page.getByText("No active memberships.",{exact:false})).toBeVisible();}
 else{expect(r.status()).toBe(200);const d=await r.json();expect(Object.keys(d.records).sort()).toEqual([...kinds].sort());expect(d.records.learner.map(x=>x.code).filter(x=>codes.includes(x)).sort()).toEqual([...codes].sort());expect(d.records.learner.some(x=>x.code==="QA-FOREIGN")).toBe(false);if(!codes.includes("QA-UNASSIGNED"))expect(d.records.learner.some(x=>x.code==="QA-UNASSIGNED")).toBe(false);await page.getByRole("button",{name:"Open institute"}).click();await expect(page.getByRole("heading",{name:"Learner codes"})).toBeVisible();}
 const direct=await raw(c,auth.access_token,"st_learners","code=in.(QA-ASSIGNED,QA-UNASSIGNED,QA-FOREIGN)");expect(direct.status).toBe(200);expect((await direct.json()).map(x=>x.code).sort()).toEqual([...codes].sort());
 const invoice=await raw(c,auth.access_token,"st_invoices","institute_id=eq."+tenant);expect(invoice.status).toBe(200);if(!kinds.includes("invoice"))expect(await invoice.json()).toEqual([]);
 const write=await raw(c,auth.access_token,"st_batches","","POST",{institute_id:tenant,name:"QA unauthorized"});expect([401,403]).toContain(write.status);
 const escalate=await raw(c,auth.access_token,"st_memberships","institute_id=eq."+tenant+"&user_id=eq."+auth.user.id,"PATCH",{role:"institute_admin",active:true});expect([401,403]).toContain(escalate.status);
 }finally{await ctx.close();}
 }
});

test("teacher attendance insert is batch-scoped and other roles cannot write",async({browser})=>{
 const c=config(),tenant=process.env.STAGING_TENANT_A;
 const teacher=await rawAuth(c,process.env.STAGING_TEACHER_EMAIL,process.env.STAGING_TEACHER_PASSWORD);
 const guardian=await rawAuth(c,process.env.STAGING_GUARDIAN_EMAIL,process.env.STAGING_GUARDIAN_PASSWORD);
 const ctx=await browser.newContext({baseURL:base});try{const p=await ctx.newPage();await p.goto("/portal");await p.getByLabel("Email",{exact:true}).fill(process.env.STAGING_TEACHER_EMAIL);await p.getByLabel("Password",{exact:true}).fill(process.env.STAGING_TEACHER_PASSWORD);await p.getByRole("button",{name:"Sign in",exact:true}).click();await p.getByRole("button",{name:"Open institute"}).click();
 await p.getByLabel("Date",{exact:true}).fill("2026-11-27");await p.getByRole("button",{name:"Record attendance"}).click();await expect(p.getByText("Attendance recorded.",{exact:true})).toBeVisible();
 for(const learner of [process.env.STAGING_UNASSIGNED_LEARNER,process.env.STAGING_FOREIGN_LEARNER]){const r=await raw(c,teacher.access_token,"st_attendance","","POST",{institute_id:tenant,learner_id:learner,day:"2026-11-27",status:"present"});expect([401,403]).toContain(r.status);}
 const denied=await raw(c,guardian.access_token,"st_attendance","","POST",{institute_id:tenant,learner_id:process.env.STAGING_ASSIGNED_LEARNER,day:"2026-11-28",status:"present"});expect([401,403]).toContain(denied.status);
 }finally{await ctx.close();}
});
test("subscription quotes are immutable, idempotent and separately reviewed",async({browser})=>{
 const c=config(),a=await browser.newContext({baseURL:base}),b=await browser.newContext({baseURL:base}),r=await browser.newContext({baseURL:base});
 const call=(ctx,method,data)=>ctx.request.fetch(base+"/api/v2/subscription",{method,headers:{Origin:base},...(data?{data}:{}),maxRedirects:0});
 try{
 for(const [ctx,email,password] of [[a,process.env.STAGING_OWNER_A_EMAIL,process.env.STAGING_OWNER_A_PASSWORD],[b,process.env.STAGING_OWNER_B_EMAIL,process.env.STAGING_OWNER_B_PASSWORD],[r,process.env.STAGING_REVIEWER_EMAIL,process.env.STAGING_REVIEWER_PASSWORD]]){expect((await ctx.request.post(base+"/api/v2/session",{headers:{Origin:base},data:{email,password}})).status()).toBe(200);}
 const request={plan:"pro",months:2,request_key:randomUUID(),monthly_paise:1,institute_id:process.env.STAGING_TENANT_B};
 const res=await call(a,"POST",request);expect(res.status()).toBe(201);const q=(await res.json()).quote;expect(q.subtotal_paise).toBe(199800);expect(q.institute_id).toBe(process.env.STAGING_TENANT_A);
 const again=await call(a,"POST",request);expect(again.status()).toBe(200);expect((await again.json()).quote.id).toBe(q.id);
 expect((await call(a,"POST",{...request,months:3})).status()).toBe(409);
 expect((await (await call(b,"GET")).json()).quotes.some(x=>x.id===q.id)).toBe(false);
 expect((await call(a,"PATCH",{quote_id:q.id,decision:"approved"})).status()).toBe(403);
 const reviewerPage=await r.newPage();await reviewerPage.goto("/coaching/subscriptions");await reviewerPage.getByRole("button",{name:"Use existing session"}).click();await expect(reviewerPage.getByRole("heading",{name:"Platform commercial review"})).toBeVisible();
 await reviewerPage.getByRole("button",{name:"Approve quote"}).click();await expect(reviewerPage.getByText("Review recorded.",{exact:true})).toBeVisible();
 expect((await call(r,"PATCH",{quote_id:q.id,decision:"rejected"})).status()).toBe(409);
 const own=(await (await call(a,"GET")).json()).quotes.find(x=>x.id===q.id);expect(own.decision).toBe("approved");expect((await (await call(a,"GET")).json()).summary.approvedQuotePaise).toBe(199800);
 const auth=await rawAuth(c,process.env.STAGING_OWNER_A_EMAIL,process.env.STAGING_OWNER_A_PASSWORD);
 const forged=await raw(c,auth.access_token,"st_subscription_quotes","","POST",{institute_id:q.institute_id,plan_code:"pro",plan_version:1,monthly_paise:1,months:2,request_key:randomUUID()});expect([401,403]).toContain(forged.status);
 const mutate=await raw(c,auth.access_token,"st_subscription_quotes","id=eq."+q.id,"PATCH",{months:12});expect([401,403]).toContain(mutate.status);
 const platform=await rawAuth(c,process.env.STAGING_REVIEWER_EMAIL,process.env.STAGING_REVIEWER_PASSWORD);const learner=await raw(c,platform.access_token,"st_learners");expect(await learner.json()).toEqual([]);
 }finally{await a.close();await b.close();await r.close();}
});

test("manual UPI approval, bank confirmation, tenant and replay protection",async({browser})=>{
 const c=config(),a=await browser.newContext({baseURL:base}),b=await browser.newContext({baseURL:base}),r=await browser.newContext({baseURL:base});
 const call=(ctx,path,method,data)=>ctx.request.fetch(base+path,{method,headers:{Origin:base},...(data?{data}:{}),maxRedirects:0});
 try{
 for(const [ctx,email,password] of [[a,process.env.STAGING_OWNER_A_EMAIL,process.env.STAGING_OWNER_A_PASSWORD],[b,process.env.STAGING_OWNER_B_EMAIL,process.env.STAGING_OWNER_B_PASSWORD],[r,process.env.STAGING_REVIEWER_EMAIL,process.env.STAGING_REVIEWER_PASSWORD]])expect((await call(ctx,"/api/v2/session","POST",{email,password})).status()).toBe(200);
 const q=(await (await call(a,"/api/v2/subscription","POST",{plan:"starter",months:1,request_key:randomUUID()})).json()).quote;
 const path="/api/v2/manual-upi?quote="+q.id;
 const mutate=(ctx,method,data)=>call(ctx,path,method,{quote_id:q.id,...data});
 expect((await call(a,path,"GET")).status()).toBe(409);
 expect((await call(r,"/api/v2/subscription","PATCH",{quote_id:q.id,decision:"approved"})).status()).toBe(200);
 expect((await call(b,path,"GET")).status()).toBe(404);
 expect((await mutate(a,"POST",{action:"request",confirmed:true,amount_paise:49900})).status()).toBe(403);
 expect((await mutate(r,"POST",{action:"request",confirmed:true,amount_paise:49900})).status()).toBe(201);
 const before=await (await call(a,path,"GET")).json();expect(before.instructions.vpa).toBe("synthetic@invalid");expect(before.verified).toBe(false);
 const claim=await mutate(a,"POST",{action:"claim",rrn:"012345678901"});expect(claim.status()).toBe(201);const id=(await claim.json()).claim.id;
 expect((await mutate(a,"POST",{action:"claim",rrn:"012345678901"})).status()).toBe(200);
 expect((await mutate(a,"PATCH",{claim_id:id,decision:"verified",bank_confirmed:true})).status()).toBe(403);
 expect((await mutate(r,"PATCH",{claim_id:id,decision:"verified"})).status()).toBe(400);
 expect((await mutate(r,"PATCH",{claim_id:id,decision:"verified",bank_confirmed:true})).status()).toBe(200);
 const after=await (await call(a,path,"GET")).json();expect(after.verified).toBe(true);expect(after.instructions).toBeNull();expect(after.claims[0].decision).toBe("verified");
 expect((await mutate(r,"PATCH",{claim_id:id,decision:"verified",bank_confirmed:true})).status()).toBe(409);
 const auth=await rawAuth(c,process.env.STAGING_OWNER_A_EMAIL,process.env.STAGING_OWNER_A_PASSWORD);
 const forged=await raw(c,auth.access_token,"st_upi_decisions","","POST",{claim_id:id,payment_id:before.payment.id,rrn:"012345678901",reviewer_id:auth.user.id,decision:"verified"});expect([401,403]).toContain(forged.status);
 }finally{await a.close();await b.close();await r.close();}
});

test("private cloud practice merges devices and rejects other accounts",async({browser})=>{
 const c=config(),a=await browser.newContext({baseURL:base}),b=await browser.newContext({baseURL:base});const path="/api/v2/learning/cloud";
 const call=(ctx,path,method,data)=>ctx.request.fetch(base+path,{method,headers:{Origin:base},...(data?{data}:{}),maxRedirects:0});
 try{
 for(const [ctx,label] of [[a,"STUDENT"],[b,"GUARDIAN"]])expect((await call(ctx,"/api/v2/session","POST",{email:process.env["STAGING_"+label+"_EMAIL"],password:process.env["STAGING_"+label+"_PASSWORD"]})).status()).toBe(200);
 expect((await call(b,path,"GET")).status()).toBe(403);
 const x=await call(a,path,"POST",{progress:{money:["cost"]}});expect(x.status()).toBe(201);
 expect((await call(a,path,"POST",{progress:{money:["cash","invalid"]}})).status()).toBe(200);
 const saved=await (await call(a,path,"GET")).json();expect(saved.progress.money).toEqual(["cost","cash"]);
 const guardian=await rawAuth(c,process.env.STAGING_GUARDIAN_EMAIL,process.env.STAGING_GUARDIAN_PASSWORD);expect(await (await raw(c,guardian.access_token,"st_cloud_progress")).json()).toEqual([]);
 const page=await a.newPage();await page.goto("/student/cloud");await page.getByRole("button",{name:"Load cloud progress"}).click();await expect(page.getByText("2 saved practice checks",{exact:true})).toBeVisible();
 expect((await call(a,path,"DELETE",{revision:saved.revision-1})).status()).toBe(409);
 expect((await call(a,path,"DELETE",{revision:saved.revision})).status()).toBe(200);expect((await (await call(a,path,"GET")).json()).revision).toBe(0);
 }finally{await a.close();await b.close();}
});
test("marketplace review gate and withdrawal with independent moderator",async({browser})=>{
 const a=await browser.newContext({baseURL:base}),r=await browser.newContext({baseURL:base});const path="/api/v2/marketplace";
 const call=(ctx,path,method,data)=>ctx.request.fetch(base+path,{method,headers:{Origin:base},...(data?{data}:{}),maxRedirects:0});
 try{
 for(const [ctx,label] of [[a,"OWNER_A"],[r,"REVIEWER"]])expect((await call(ctx,"/api/v2/session","POST",{email:process.env["STAGING_"+label+"_EMAIL"],password:process.env["STAGING_"+label+"_PASSWORD"]})).status()).toBe(200);
 const res=await call(a,path,"POST",{display_name:"QA reviewed institute",city:"Kanpur",subject:"school",description:"Synthetic listing for review.",status:"published"});expect(res.status()).toBe(201);const id=(await res.json()).listing.id;
 const visible=async()=> (await (await call(a,path,"GET")).json()).listings.some(x=>x.id===id);
 expect(await visible()).toBe(false);expect((await call(a,path,"PATCH",{listing_id:id,status:"published",verified_identity:true,verified_details:true})).status()).toBe(403);
 expect((await call(r,path,"PATCH",{listing_id:id,status:"published",verified_identity:true})).status()).toBe(400);
 const p=await r.newPage();await p.goto("/admin/control");await p.getByRole("button",{name:"Load authorized workspace"}).click();const item=p.locator("article.lesson-example").filter({hasText:"QA reviewed institute"});await item.getByLabel("I independently verified institute identity.").check();await item.getByLabel("I checked public details and supporting evidence.").check();await item.getByRole("button",{name:"Publish listing"}).click();await expect(p.getByText("Listing published.",{exact:true})).toBeVisible();
 expect(await visible()).toBe(true);
 await item.getByRole("button",{name:"Withdraw listing"}).click();await expect(p.getByText("Listing withdrawn.",{exact:true})).toBeVisible();expect(await visible()).toBe(false);
 }finally{await a.close();await r.close();}
});

test("platform governance: exact totals, restricted directory, suspension and immutable audit",async({browser})=>{
 const c=config(),ops=await browser.newContext({baseURL:base}),owner=await browser.newContext({baseURL:base}),teacher=await browser.newContext({baseURL:base});
 const call=(ctx,path,method="GET",data)=>ctx.request.fetch(base+path,{method,headers:{Origin:base},...(data?{data}:{}),maxRedirects:0});
 try{
 for(const [ctx,label] of [[ops,"OPS"],[owner,"OWNER_A"],[teacher,"TEACHER"]])expect((await call(ctx,"/api/v2/session","POST",{email:process.env["STAGING_"+label+"_EMAIL"],password:process.env["STAGING_"+label+"_PASSWORD"]})).status()).toBe(200);
 const path="/api/v2/admin";
 expect([401,403]).toContain((await call(owner,path+"?mode=users")).status());
 const r=await call(ops,path+"?mode=overview");expect(r.status()).toBe(200);const {overview}=await r.json();expect(overview.institutes).toBe(2);expect(overview.accounts).toBeGreaterThanOrEqual(10);expect(overview.verifiedPlatformPaymentPaise).toBeGreaterThanOrEqual(49900);
 const userList=await call(ops,path+"?mode=users&search=qa-teacher");expect(userList.status()).toBe(200);const target=(await userList.json()).users[0];expect(target.email).toBe(process.env.STAGING_TEACHER_EMAIL);expect(target.suspended).toBe(false);
 const auth=await rawAuth(c,process.env.STAGING_TEACHER_EMAIL,process.env.STAGING_TEACHER_PASSWORD);
 const req={target:target.id,expected:target.revision,desired:true,reason_code:"security"};
 expect([401,403]).toContain((await call(owner,path,"PATCH",req)).status());
 expect((await call(ops,path,"PATCH",req)).status()).toBe(200);
 expect((await call(teacher,"/api/v2/portal")).status()).toBe(403);
 const direct=await raw(c,auth.access_token,"st_learners","code=eq.QA-ASSIGNED");expect(direct.status).toBe(200);expect(await direct.json()).toEqual([]);
 expect((await call(ops,path,"PATCH",req)).status()).toBe(409);
 const restored=await call(ops,path,"PATCH",{target:target.id,expected:target.revision+1,desired:false,reason_code:"resolved"});expect(restored.status()).toBe(200);
 expect((await call(teacher,"/api/v2/portal")).status()).toBe(200);
 const audit=await (await call(ops,path+"?mode=audit")).json();expect(audit.events.filter(e=>e.target_id===target.id).map(e=>e.suspended)).toEqual([false,true]);
 const ownAdmin=(await (await call(ops,path+"?mode=users&search=qa-ops")).json()).users[0];expect(ownAdmin.protected).toBe(true);expect([401,403]).toContain((await call(ops,path,"PATCH",{target:ownAdmin.id,expected:0,desired:true,reason_code:"security"})).status());
 const p=await ops.newPage();await p.goto("/admin/operations");await p.getByRole("button",{name:"Load platform analytics"}).click();await expect(p.getByRole("heading",{name:"Registered accounts"})).toBeVisible();
 await p.getByRole("button",{name:"System health"}).click();await p.getByRole("button",{name:"Run health check"}).click();await expect(p.getByRole("heading",{name:"Ready",exact:true})).toBeVisible();
 }finally{await ops.close();await owner.close();await teacher.close();}
});

test("coaching test series tenant, plan and student boundaries",async({browser})=>{
 test.setTimeout(120000);const c=config();const a=await browser.newContext({baseURL:base}),b=await browser.newContext({baseURL:base});try{const p=await a.newPage(),q=await b.newPage();const ad=await login(p,process.env.STAGING_OWNER_A_EMAIL,process.env.STAGING_OWNER_A_PASSWORD);await login(q,process.env.STAGING_OWNER_B_EMAIL,process.env.STAGING_OWNER_B_PASSWORD);
 const auth=await rawAuth(c,process.env.STAGING_OWNER_A_EMAIL,process.env.STAGING_OWNER_A_PASSWORD),ops=await rawAuth(c,process.env.STAGING_OPS_EMAIL,process.env.STAGING_OPS_PASSWORD),student=await rawAuth(c,process.env.STAGING_STUDENT_EMAIL,process.env.STAGING_STUDENT_PASSWORD);
 const rpc=(token,input)=>raw(c,token,"rpc/st_test_series_action","","POST",{input});const api=(page,data)=>page.request.post(base+"/api/v2/test-series",{headers:{Origin:base},data});
 const batch=ad.records.batch.find(x=>x.name==="QA Assigned batch"),learner=ad.records.learner.find(x=>x.code==="QA-ASSIGNED");
 expect((await rpc(auth.access_token,{action:"admin_list"})).status).toBe(403);
 const set=await rpc(ops.access_token,{action:"assign",institute:ad.institute.id,tier:"starter",revision:0});expect(set.status).toBe(200);
 const unrelated=await save(p,"invoice",{learner_id:learner.id,description:"QA unrelated fee",amount_paise:15000,due_on:"2026-11-30"});const unrelatedPaid=await save(p,"receipt",{invoice_id:unrelated.id,method:"cash"});
 const created=await api(p,{action:"create",title:"QA practice "+randomUUID(),batch:batch.id,fee:15000,courses:["money"],count:3,duration_minutes:30});expect(created.status()).toBe(200);const series=(await created.json()).id;
 expect((await api(q,{action:"publish",series})).ok()).toBe(false);expect((await api(p,{action:"publish",series})).ok()).toBe(true);
 expect((await api(p,{action:"enroll",series,learner:learner.id})).ok()).toBe(false);
 expect((await api(p,{action:"enroll",series,learner:learner.id,receipt:unrelatedPaid.id})).ok()).toBe(false);
 const invoice=await api(p,{action:"invoice",series,learner:learner.id});expect(invoice.status()).toBe(200);const invoiceId=(await invoice.json()).invoice;const paid=await save(p,"receipt",{invoice_id:invoiceId,method:"cash"});
 expect((await api(p,{action:"enroll",series,learner:learner.id,receipt:paid.id})).ok()).toBe(true);
 const open=await rpc(student.access_token,{action:"open",series,learner:learner.id});expect(open.status).toBe(200);const attempt=await open.json();expect(attempt.questions.every(x=>!Object.hasOwn(x,"answer"))).toBe(true);expect(Date.parse(attempt.deadline)-Date.parse(attempt.started_at)).toBe(1800000);const reopened=await rpc(student.access_token,{action:"open",series,learner:learner.id});expect((await reopened.json()).deadline).toBe(attempt.deadline);expect((await rpc(student.access_token,{action:"analytics"})).ok).toBe(false);expect((await rpc(student.access_token,{action:"import_allow"})).ok).toBe(false);
 expect((await rpc(student.access_token,{action:"submit",series,learner:learner.id,answers:[1,0,3]})).ok).toBe(false);
 const submit=await rpc(student.access_token,{action:"submit",series,learner:learner.id,answers:[1,0,2]});expect(submit.status).toBe(200);expect((await submit.json()).score).toBe(3);const analytics=await api(p,{action:"analytics"});expect(analytics.status(),"Owner analytics must return successfully").toBe(200);const metrics=(await analytics.json()).series.find(x=>x.id===series);expect(metrics.submitted).toBe(1);expect(metrics.enrolled).toBe(1);expect(Number(metrics.average_percent)).toBe(100);const foreign=await api(q,{action:"analytics"});expect(foreign.status(),"Other tenant analytics must return only own records").toBe(200);expect((await foreign.json()).series.some(x=>x.id===series)).toBe(false);
 expect((await rpc(student.access_token,{action:"submit",series,learner:learner.id,answers:[1,0,2]})).ok).toBe(false);
 }finally{await a.close();await b.close();}
});

test("enterprise branding is tenant-scoped and only owner can write",async()=>{const c=config();const [a,b,ops,student]=await Promise.all([rawAuth(c,process.env.STAGING_OWNER_A_EMAIL,process.env.STAGING_OWNER_A_PASSWORD),rawAuth(c,process.env.STAGING_OWNER_B_EMAIL,process.env.STAGING_OWNER_B_PASSWORD),rawAuth(c,process.env.STAGING_OPS_EMAIL,process.env.STAGING_OPS_PASSWORD),rawAuth(c,process.env.STAGING_STUDENT_EMAIL,process.env.STAGING_STUDENT_PASSWORD)]);const tenant=process.env.STAGING_TENANT_A;const rpc=(token,name,body)=>raw(c,token,"rpc/"+name,"","POST",body);const listing=await rpc(ops.access_token,"st_test_series_action",{input:{action:"admin_list"}});expect(listing.ok).toBe(true);const current=(await listing.json()).institutes.find(i=>i.id===tenant);if(current.tier!=="enterprise"){const set=await rpc(ops.access_token,"st_test_series_action",{input:{action:"assign",institute:tenant,tier:"enterprise",revision:current.revision}});expect(set.ok).toBe(true);}const initial=await rpc(a.access_token,"st_brand_get",{target:tenant});expect(initial.ok).toBe(true);const previous=await initial.json();const input={name:"QA School",headline:"Learn together",theme:"ocean",logo:"",revision:previous.brand?.revision||0};expect((await rpc(a.access_token,"st_brand_save",{input})).ok).toBe(true);expect((await rpc(student.access_token,"st_brand_save",{input})).ok).toBe(false);expect((await rpc(b.access_token,"st_brand_get",{target:tenant})).ok).toBe(false);const visible=await rpc(student.access_token,"st_brand_get",{target:tenant});expect(visible.ok).toBe(true);expect((await visible.json()).brand.name).toBe("QA School");});

test("series page boundaries reject negative or non-page offsets",async()=>{const c=config(),a=await rawAuth(c,process.env.STAGING_OWNER_A_EMAIL,process.env.STAGING_OWNER_A_PASSWORD);for(const offset of [-100,1])expect((await raw(c,a.access_token,"rpc/st_test_series_action","","POST",{input:{action:"list",offset}})).ok).toBe(false);const good=await raw(c,a.access_token,"rpc/st_test_series_action","","POST",{input:{action:"list",offset:100}});expect(good.ok).toBe(true);expect((await good.json()).offset).toBe(100);});

test("research archive is publicly readable but ordinary authenticated users cannot write",async({request})=>{const c=config();const a=await rawAuth(c,process.env.STAGING_OWNER_A_EMAIL,process.env.STAGING_OWNER_A_PASSWORD);const read=await raw(c,a.access_token,"st_venture_signals","select=id&limit=1");expect(read.status).toBe(200);const write=await raw(c,a.access_token,"st_venture_signals","","POST",{id:"a".repeat(64),fingerprint:"b".repeat(64),title:"Synthetic unauthorized research",url:"https://pib.gov.in/test",published_at:new Date().toISOString(),source_id:"pib",source_name:"PIB",region:"India",kind:"policy",category:"AI & digital"});expect(write.ok).toBe(false);const rpcWrite=await raw(c,a.access_token,"rpc/st_ingest_venture_signals","","POST",{records:[]});expect(rpcWrite.ok).toBe(false);const commitWrite=await raw(c,a.access_token,"rpc/st_commit_venture_refresh","","POST",{run:{}});expect(commitWrite.ok).toBe(false);const publicRead=await request.get(base+"/api/v2/venture/discovery");expect(publicRead.status()).toBe(200);expect((await publicRead.json()).status).toBe("not_yet_refreshed");const cron=await request.get(base+"/api/v2/venture/discovery/refresh");expect(cron.status()).toBe(401);});

test("cloud experiment snapshot is private and rejects stale writes",async({browser})=>{const c=config(),a=await browser.newContext({baseURL:base}),b=await browser.newContext({baseURL:base});const path="/api/v2/learning/experiments";const call=(ctx,path,method,data)=>ctx.request.fetch(base+path,{method,headers:{Origin:base},...(data?{data}:{}),maxRedirects:0});try{for(const [ctx,label] of [[a,"STUDENT"],[b,"GUARDIAN"]])expect((await call(ctx,"/api/v2/session","POST",{email:process.env["STAGING_"+label+"_EMAIL"],password:process.env["STAGING_"+label+"_PASSWORD"]})).status()).toBe(200);expect((await call(b,path,"GET")).status()).toBe(403);const record={id:"solar",prediction:"Check usable energy",reflection:"Efficiency is fixed",trials:[[20,85,18],[21,85,18],[22,85,18]].map(inputs=>({inputs}))};const saved=await call(a,path,"POST",{records:[record],revision:0});expect(saved.status()).toBe(201);expect((await saved.json()).records[0].trials[0].outputs.usable).toBe(17);expect((await call(a,path,"POST",{records:[record],revision:0})).status()).toBe(409);const guardian=await rawAuth(c,process.env.STAGING_GUARDIAN_EMAIL,process.env.STAGING_GUARDIAN_PASSWORD);expect(await (await raw(c,guardian.access_token,"st_cloud_experiments")).json()).toEqual([]);expect((await call(a,path,"DELETE",{revision:1})).status()).toBe(200);}finally{await a.close();await b.close();}});
