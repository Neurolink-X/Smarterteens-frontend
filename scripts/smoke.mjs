import assert from "node:assert/strict";
import fs from "node:fs";
const base="http://localhost:3000";
const registry=JSON.parse(fs.readFileSync("qa/feature-contracts.json","utf8"));
for(const p of [...new Set(registry.features.flatMap(f=>f.pages)),"/api/health"]){const r=await fetch(base+p);assert.equal(r.status,200,p);assert.equal(r.headers.get("x-content-type-options"),"nosniff",p);assert.equal(r.headers.get("x-frame-options"),"DENY",p);}
const post=(p,b)=>fetch(base+p,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(b)});
const money=await post("/api/v2/labs/money",{purchased:20,sold:15,unitCost:40,unitPrice:65,overhead:100});assert.equal(money.status,200);assert.deepEqual(await money.json(),{sales:975,cashSpent:900,cashChange:75,profit:275,inventoryCost:200});
assert.equal((await post("/api/v2/labs/money",{})).status,400);
for(const invalid of [{purchased:1,sold:2,unitCost:10,unitPrice:20,overhead:0},{purchased:1,sold:1,unitCost:"10",unitPrice:20,overhead:0},{purchased:1,sold:1,unitCost:10.5,unitPrice:20,overhead:0}]) assert.equal((await post("/api/v2/labs/money",invalid)).status,400);
const loss=await post("/api/v2/labs/money",{purchased:10,sold:0,unitCost:10,unitPrice:20,overhead:100});assert.equal(loss.status,200);assert.deepEqual(await loss.json(),{sales:0,cashSpent:200,cashChange:-200,profit:-100,inventoryCost:100});
const quote=await post("/api/v2/coaching/estimate",{plan:"pro",months:12});assert.equal(quote.status,200);assert.equal((await quote.json()).subtotal,11988);
assert.equal((await post("/api/v2/coaching/estimate",{plan:"fake",months:1})).status,400);
const diag=await fetch(base+"/api/v2/learning/diagnostic");assert.equal(diag.status,200);const exercise=await diag.json();assert.equal(exercise.items.length,8);assert.ok(exercise.items.every(q=>q.question.length===3&&!Object.hasOwn(q,"correct")));
assert.equal((await post("/api/v2/learning/diagnostic",{version:"expired",answers:{}})).status,409);
assert.equal((await post("/api/v2/learning/diagnostic",{version:exercise.version,answers:{}})).status,400);
assert.equal((await fetch(base+"/api/v2/workspace")).status,401);
assert.equal((await fetch(base+"/api/v2/session")).status,401);
assert.equal((await post("/api/v2/workspace",{kind:"batch",record:{name:"Example"}})).status,403);
assert.equal((await fetch(base+"/api/v2/portal")).status,401);
assert.equal((await fetch(base+"/api/v2/subscription")).status,401);
assert.equal((await fetch(base+"/api/v2/manual-upi")).status,401);
assert.equal((await fetch(base+"/api/v2/learning/cloud")).status,401);
assert.equal((await fetch(base+"/api/v2/marketplace?mode=manage")).status,401);
assert.equal((await fetch(base+"/api/v2/admin")).status,401);
const ready=await fetch(base+"/api/ready");assert.equal(ready.status,503);assert.equal((await ready.json()).status,"unavailable");
console.log("HTTP smoke checks passed");

const knowledge=await fetch(base+"/api/v2/learning/knowledge?subject=Science&q=climate");assert.equal(knowledge.status,200);assert.equal((await knowledge.json()).items.length,1);
assert.equal((await fetch(base+"/api/v2/learning/knowledge?subject=unknown")).status,400);
const mentor=await post("/api/v2/learning/mentor",{course:"money",lesson:"cost",mode:"hint"});assert.equal(mentor.status,200);assert.equal((await mentor.json()).engine,"curated-guidance");
assert.equal((await post("/api/v2/learning/mentor",{course:"money",lesson:"cost",mode:"unknown"})).status,400);
assert.equal((await post("/api/v2/learning/mentor",{course:"money",lesson:"cost",mode:"hint",prompt:"private"})).status,400);

assert.equal((await fetch(base+"/api/v2/test-series")).status,401);
assert.equal((await post("/api/v2/test-series",{action:"create"})).status,403);

const paper=await post("/api/v2/coaching/paper",{courses:["math"],count:3});assert.equal(paper.status,200);assert.equal((await paper.json()).questions.length,3);assert.equal((await post("/api/v2/coaching/paper",{courses:["fake"],count:3})).status,400);

assert.equal((await fetch(base+"/api/v2/coaching/import",{method:"POST",headers:{"Content-Type":"application/pdf","Origin":base,"X-ST-Paper-Consent":"yes"},body:"%PDF-1.4 example"})).status,401);
