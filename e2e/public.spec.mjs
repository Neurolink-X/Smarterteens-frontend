import {test,expect} from "@playwright/test";
import fs from "node:fs";
import {items} from "../lib/diagnostic.mjs";
import {courses} from "../lib/courses.mjs";
const registry=JSON.parse(fs.readFileSync("qa/feature-contracts.json","utf8"));
const pages=[...new Set(registry.features.flatMap(f=>f.pages))].filter(p=>p!=="/workspace");
const errors=new WeakMap();
test.beforeEach(({page})=>{const e=[];errors.set(page,e);page.on("pageerror",x=>e.push(x.message));page.on("console",m=>{if(m.type()==="error")e.push(m.text());});});
test.afterEach(({page})=>{expect(errors.get(page),"Browser runtime/console errors").toEqual([]);});
for(const route of pages)test("responsive route "+route,async({page})=>{
 const r=await page.goto(route);expect(r.status()).toBe(200);await expect(page.locator("main")).toBeVisible();
 await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2)).toBe(true);
 const links=page.locator("main a[href]");for(const a of await links.all()){const href=await a.getAttribute("href");expect(href).not.toBe("");}
});
test("navigation opens correct page and mobile menu closes",async({page,isMobile})=>{
 await page.goto("/");if(isMobile)await page.getByRole("button",{name:"Menu",exact:true}).click();
 await page.getByRole("navigation").getByRole("link",{name:"Courses",exact:true}).click();await expect(page).toHaveURL(/\/courses$/);
 if(isMobile)await expect(page.getByRole("button",{name:"Menu",exact:true})).toBeVisible();
 const search=page.getByRole("searchbox").or(page.locator('input[type="search"]'));await search.fill("does-not-exist-987");await expect(page.getByText("No matching pathways")).toBeVisible();await page.getByRole("button",{name:"Clear filters"}).click();await expect(page.getByText("Money and entrepreneurship",{exact:true})).toBeVisible();
});
test("wrong answer does not count; correct answer survives reload and appears in family summary",async({page})=>{
 await page.goto("/course/money");const radios=page.getByRole("radio");const check=page.getByRole("button",{name:"Check answer"});await radios.nth(0).check();await check.click();await expect(page.getByRole("status")).toContainText("Try again");await expect(page.getByText("0 of 3 checks completed")).toBeVisible();await radios.nth(1).check();await check.click();await expect(page.getByRole("status")).toContainText("Correct");await expect(page.getByText("1 of 3 checks completed")).toBeVisible();await page.reload();await expect(page.getByText("1 of 3 checks completed")).toBeVisible();await page.goto("/student");await expect(page.getByText("1/"+courses.reduce((n,c)=>n+c.lessons.length,0)+" completed checks")).toBeVisible();await page.getByLabel("Interest").selectOption("business");await expect(page.getByText("Plan a pretend shop",{exact:false})).toBeVisible();await page.reload();await expect(page.getByLabel("Interest")).toHaveValue("business");
});
test("diagnostic real API, language switch, results and next steps",async({page})=>{
 let gets=0,posts=0;page.on("request",r=>{if(r.url().endsWith("/api/v2/learning/diagnostic"))r.method()==="GET"?gets++:posts++;});
 await page.goto("/diagnostic");await expect(page.locator("fieldset")).toHaveCount(items.length);await page.getByLabel("Language").selectOption("2");await expect(page.getByRole("heading",{name:"Apna agla learning step khojo"})).toBeVisible();await page.getByLabel("Language").selectOption("0");await expect(page.getByRole("button",{name:"Check my answers"})).toBeDisabled();
 for(const [i,q] of items.entries())await page.locator("fieldset").nth(i).getByRole("radio").nth(q.correct).check();
 await page.getByRole("button",{name:"Check my answers"}).click();await expect(page.getByText("8/8 Correct answers")).toBeVisible();await expect(page.getByRole("link",{name:"Open related lessons →"})).toHaveCount(4);expect(gets).toBe(1);expect(posts).toBe(1);
});
test("money inputs stay local; explicit verification calls API once",async({page})=>{
 let calls=0;page.on("request",r=>{if(r.url().endsWith("/api/v2/labs/money"))calls++;});await page.goto("/labs");const slider=page.locator('input[type=range]').first();await slider.focus();await slider.press("End");expect(calls).toBe(0);await page.getByRole("button",{name:"Verify with server"}).click();await expect(page.getByText("Server calculation matches.")).toBeVisible();expect(calls).toBe(1);
});
test("future mobility calculation changes and resets",async({page})=>{await page.goto("/future");const lab=page.locator("#mobility");await expect(lab.getByText("150 kWh")).toBeVisible();await lab.locator('input[type=range]').first().focus();await lab.locator('input[type=range]').first().press("Home");await expect(lab.getByText("0 kWh")).toBeVisible();await lab.getByRole("button",{name:"Reset example"}).click();await expect(lab.getByText("150 kWh")).toBeVisible();});
test("paper builder and brand preview are interactive",async({page})=>{await page.goto("/coaching/paper");await page.getByRole("button",{name:"Create draft paper"}).click();await expect(page.getByRole("heading",{name:"Practice question paper"})).toBeVisible();await page.getByRole("button",{name:"Show teacher key"}).click();await expect(page.getByRole("heading",{name:"Teacher answer key"})).toBeVisible();await page.goto("/coaching/brand");await page.getByLabel("Institute display name").fill("QA Example Institute");await expect(page.getByText("QA Example Institute",{exact:true})).toBeVisible();await page.getByRole("button",{name:"Reset draft"}).click();await expect(page.getByText("QA Example Institute",{exact:true})).toHaveCount(0);});
test("invalid route and legacy redirects",async({request})=>{expect((await request.get("/course/nonexistent-qa-course")).status()).toBe(404);expect((await request.get("/course/1",{maxRedirects:0})).status()).toBe(307);});
test("health and public API latency budget and private no-cache contract",async({request})=>{const samples=[];for(let i=0;i<12;i++){const start=performance.now();const r=await request.get("/api/health");expect(r.ok()).toBe(true);expect(r.headers()["cache-control"]).toContain("no-store");samples.push(performance.now()-start);}samples.sort((a,b)=>a-b);expect(samples[Math.ceil(samples.length*.95)-1],"Local CI health p95 (not production SLA)").toBeLessThan(1500);});

test("India skills: wrong answer, correct answer, language and persistent practice",async({page})=>{await page.goto("/india-skills");const skill=page.locator("#skill-numeracy");await skill.getByRole("radio").nth(0).check();await skill.getByRole("button",{name:"Check answer"}).click();await expect(skill.getByRole("status")).toContainText("Try again");await expect(page.getByText("0/8 Practice checks")).toBeVisible();await skill.getByRole("radio").nth(1).check();await skill.getByRole("button",{name:"Check answer"}).click();await expect(page.getByText("1/8 Practice checks")).toBeVisible();await page.getByLabel("Language").selectOption("1");await expect(page.getByRole("heading",{name:"भारत के वास्तविक जीवन के कौशल"})).toBeVisible();await page.reload();await expect(page.getByText("1/8 Practice checks")).toBeVisible();await page.getByRole("button",{name:"Clear device checks"}).click();await expect(page.getByText("0/8 Practice checks")).toBeVisible();});
test("future engineering lab fails safe when virtual sensor invalid",async({page})=>{await page.goto("/future");await expect(page.getByText("Simulated action: water requested")).toBeVisible();await page.getByLabel("Sensor reading valid").uncheck();await expect(page.getByText("Review required — automatic action stopped")).toBeVisible();await page.getByLabel("Sensor reading valid").check();await expect(page.getByText("Simulated action: water requested")).toBeVisible();});

test("member portal exposes only sign-in before user authenticates",async({page})=>{await page.goto("/coaching");await page.getByRole("link",{name:"Open member portal"}).click();await expect(page).toHaveURL(/\/portal$/);await expect(page.getByRole("heading",{name:"Verified member sign-in"})).toBeVisible();await expect(page.getByRole("button",{name:"Open institute"})).toHaveCount(0);});

test("subscription landing requires authenticated access and makes no payment claim",async({page})=>{await page.goto("/coaching");await page.getByRole("link",{name:"Subscription quotes"}).click();await expect(page.getByRole("heading",{name:"Subscription quotes"})).toBeVisible();await expect(page.getByRole("heading",{name:"Verified account required"})).toBeVisible();await expect(page.getByRole("button",{name:"Request quote"})).toHaveCount(0);});

test("assessment draft review and cloud opt-in navigation",async({page})=>{await page.goto("/assessment-studio");await page.getByLabel("Import draft JSON").fill(JSON.stringify([{question:"Example?",options:["A","B","C","D"],answer:0,explanation:"Review this example."}]));await page.getByRole("button",{name:"Validate draft"}).click();await page.getByLabel("I checked this question, answer and factual claims.").check();await expect(page.getByText("1/1 items reviewed locally.",{exact:false})).toBeVisible();await page.goto("/student");await page.getByRole("link",{name:"Cloud practice history"}).click();await expect(page.getByRole("heading",{name:"Your cloud learning history"})).toBeVisible();});

test("operations center has restricted entry and no unauthenticated records",async({page})=>{await page.goto("/admin/control");await page.getByRole("link",{name:"Platform operations"}).click();await expect(page.getByRole("heading",{name:"Platform operations center"})).toBeVisible();await expect(page.getByRole("heading",{name:"Registered accounts"})).toHaveCount(0);});

test("financial intelligence predictions and calculations work without API requests",async({page})=>{
 await page.goto("/labs");await page.getByRole("link",{name:"Financial intelligence lab"}).click();
 await expect(page).toHaveURL(/\/labs\/finance$/);
 let calls=0;page.on("request",r=>{if(new URL(r.url()).pathname.startsWith("/api/"))calls++;});
 const budget=page.locator("#budget");
 await expect(budget.getByText("₹1,000.00",{exact:true})).toBeVisible();
 await budget.getByRole("radio").nth(1).check();await budget.getByRole("button",{name:"Check prediction"}).click();await expect(budget.locator("form").getByRole("status")).toContainText("Try again");
 await budget.getByRole("radio").nth(0).check();await budget.getByRole("button",{name:"Check prediction"}).click();await expect(budget.locator("form").getByRole("status")).toContainText("Correct");
 const income=budget.getByRole("slider").first();await income.focus();await income.press("Home");
 await expect(budget.getByText("₹9,000.00",{exact:true})).toBeVisible();
 await budget.getByRole("button",{name:"Reset budget"}).click();await expect(budget.getByText("₹1,000.00",{exact:true})).toBeVisible();
 const loan=page.locator("#loan"),rate=loan.getByRole("slider").nth(1);await rate.focus();await rate.press("Home");
 await expect(loan.getByText("₹2,000.00",{exact:true})).toBeVisible();
 expect(calls).toBe(0);
});

test("finance ledger and simulated banking require verification",async({page})=>{
 await page.goto("/labs/finance");const ledger=page.locator("#ledger");await expect(ledger.getByText(/Mismatch/)).toBeVisible();await ledger.getByRole("checkbox").check();await expect(ledger.getByText(/Ledger reconciled/)).toBeVisible();
 const upi=page.locator("#upi-practice");await upi.getByRole("combobox").selectOption("unknown");await expect(upi.getByRole("button")).toBeDisabled();await upi.getByRole("checkbox").check();await upi.getByRole("button").click();await expect(upi.getByRole("status")).toContainText("Stop");await upi.getByRole("combobox").selectOption("club");await upi.getByRole("checkbox").check();await upi.getByRole("button").click();await expect(upi.getByRole("status")).toContainText("no funds moved");
});
test("practical studio gives feedback, progresses and fails safe",async({page})=>{
 await page.goto("/labs");await page.getByRole("link",{name:"Practical learning studio"}).click();await expect(page.getByRole("heading",{name:"Fair experiment"})).toBeVisible();await page.getByRole("radio").nth(1).check();await page.getByRole("button",{name:"Check my reasoning"}).click();await expect(page.getByRole("status")).toContainText("Try again");await page.getByRole("radio").nth(0).check();await page.getByRole("button",{name:"Check my reasoning"}).click();await page.getByRole("button",{name:"Next recommended activity"}).click();await expect(page.getByRole("heading",{name:"Engineering circuit"})).toBeVisible();await page.getByLabel("Learning track").selectOption("technology");await page.getByLabel("Sensor reading valid").uncheck();await expect(page.getByText("Review required",{exact:true})).toBeVisible();
});

test("source knowledge, mentor and project portfolio are connected",async({page})=>{
 await page.goto("/");await page.getByRole("link",{name:"Global knowledge hub"}).click();await page.getByRole("searchbox").fill("climate");await page.getByRole("button",{name:"Search sources"}).click();await expect(page.getByRole("heading",{name:"Evidence of climate change"})).toBeVisible();await expect(page.getByRole("heading",{name:"Responsible AI"})).toHaveCount(0);
 await page.getByRole("link",{name:"Get guided learning"}).click();await page.getByRole("button",{name:"Get guidance"}).click();await expect(page.getByRole("heading",{name:"Costs and prices"})).toBeVisible();
 await page.goto("/missions");await page.getByRole("link",{name:"Record project evidence"}).click();for(const label of ["Goal and prediction","Method and materials","Observed result or artifact description","What would you improve?"])await page.getByLabel(label).fill("Fictional project evidence for testing");
 await page.getByRole("button",{name:"Save project evidence"}).click();await expect(page.getByRole("heading",{name:"Saved projects (1)"})).toBeVisible();await page.reload();await expect(page.getByRole("heading",{name:"Saved projects (1)"})).toBeVisible();await expect(page.getByLabel("Goal and prediction")).toHaveValue("Fictional project evidence for testing");
});

test("adaptive practice survives reload and supports explicit deletion",async({page})=>{await page.goto("/labs/practical");await page.getByRole("radio").nth(0).check();await page.getByRole("button",{name:"Check my reasoning"}).click();await expect(page.getByText("1/3 practice checks completed on this device")).toBeVisible();await page.reload();await expect(page.getByRole("heading",{name:"Engineering circuit"})).toBeVisible();page.once("dialog",d=>d.accept());await page.getByRole("button",{name:"Clear practical practice history"}).click();await expect(page.getByRole("heading",{name:"Fair experiment"})).toBeVisible();});
test("privacy disclosure connects device and cloud deletion controls",async({page})=>{await page.goto("/privacy");await expect(page.getByRole("link",{name:"Manage cloud practice history"})).toHaveAttribute("href","/student/cloud");await page.getByRole("link",{name:"Project evidence"}).click();await expect(page.getByRole("button",{name:"Clear all device project evidence"})).toBeVisible();});

test("premium homepage actions and keyboard navigation",async({page})=>{
 await page.goto("/");await expect(page.getByRole("heading",{level:1})).toContainText("Build your future.");
 const workbench=page.locator(".hero-workbench");await expect(workbench.getByRole("link")).toHaveCount(4);
 for(const [name,path] of [["Financial intelligence","/labs/finance"],["Science & engineering","/labs/cross-subject"],["AI & technology","/future"],["Real-world challenges","/labs/practical"]])await expect(workbench.getByRole("link",{name:new RegExp(name)})).toHaveAttribute("href",path);
 await page.setViewportSize({width:768,height:900});const menu=page.getByRole("button",{name:"Menu",exact:true});await menu.click();await expect(menu).not.toBeVisible();await expect(page.getByRole("navigation")).toBeVisible();await page.keyboard.press("Escape");await expect(page.getByRole("button",{name:"Menu",exact:true})).toBeFocused();await expect(page.getByRole("navigation")).not.toBeVisible();
});
test("shared layout rail and controls remain within viewport at narrow, tablet and desktop sizes",async({page})=>{
 test.setTimeout(90000);
 for(const width of [320,768,1024,1440]){
  await page.setViewportSize({width,height:900});
  for(const route of ["/","/courses","/course/money","/labs/finance","/coaching","/student/portfolio"]){
   await page.goto(route);
   await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),route+" at "+width).toBe(true);
   const result=await page.evaluate(()=>{const header=document.querySelector(".header-inner").getBoundingClientRect();const section=document.querySelector("main>section").getBoundingClientRect();const visible=[...document.querySelectorAll("main button,main input:not([type=hidden]),main select,main textarea")].filter(e=>e.getClientRects().length&&getComputedStyle(e).visibility!=="hidden");return {rail:Math.abs(header.left-section.left)<=2&&Math.abs(header.right-section.right)<=2,controls:visible.every(e=>{const r=e.getBoundingClientRect();return r.left>=-2&&r.right<=innerWidth+2;})};});
   expect(result,route+" at "+width).toEqual({rail:true,controls:true});
  }
 }
});

test("local hero and course illustrations load without remote assets; reduced motion is respected",async({page})=>{await page.emulateMedia({reducedMotion:"reduce"});await page.goto("/");const hero=page.locator(".hero-illustration");await expect(hero).toBeVisible();await expect.poll(()=>hero.evaluate(e=>e.complete&&e.naturalWidth>0)).toBe(true);await expect(hero).toHaveCSS("animation-name","none");await page.goto("/courses");const art=page.locator(".course-art img");await expect(art).toHaveCount(courses.length);for(const img of await art.all()){await img.scrollIntoViewIfNeeded();await expect.poll(()=>img.evaluate(e=>e.complete&&e.naturalWidth>0)).toBe(true);expect(await img.getAttribute("src")).toMatch(/^\/visuals\/[a-z-]+\.svg$/);expect(await img.getAttribute("loading")).toBe("lazy");}});

test("major learning and educator pages render local contextual visuals",async({page})=>{
 for(const [route,kind] of [["/labs","science"],["/labs/finance","money"],["/labs/cross-subject","science"],["/labs/practical","project"],["/future","future"],["/knowledge","knowledge"],["/mentor","mentor"],["/india-skills","knowledge"],["/student/portfolio","project"],["/student","data"],["/coaching","coaching"]]){
 await page.goto(route);const img=page.locator('.illustrated-intro img[src="/visuals/'+kind+'.svg"]');await expect(img,route).toBeVisible();await img.scrollIntoViewIfNeeded();await expect.poll(()=>img.evaluate(e=>e.complete&&e.naturalWidth>0)).toBe(true);
 }
});

test("trust messaging and marketing posters use working local assets",async({page})=>{
 await page.goto("/");await expect(page.getByRole("heading",{name:"Real practice. Transparent learning."})).toBeVisible();await expect(page.locator(".trust-panel").getByRole("link",{name:"Privacy & safety"})).toHaveAttribute("href","/privacy");
 for(const [route,kind] of [["/","hero"],["/labs","labs"],["/mentor","mentor"],["/coaching","coaching"]]){
 await page.goto(route);const poster=page.locator('[data-poster="'+kind+'"]');await expect(poster).toBeVisible();const img=poster.locator("img");await img.scrollIntoViewIfNeeded();await expect.poll(()=>img.evaluate(e=>e.complete&&e.naturalWidth>0)).toBe(true);await expect(poster).toHaveAttribute("data-art","photo");const src=await img.getAttribute("src");expect(src).toMatch(new RegExp("^/posters/"+kind+"-(960|1280)\\.webp$"));const active=await img.evaluate(e=>new URL(e.currentSrc).pathname);expect(active).toBe("/posters/"+kind+"-"+(await page.evaluate(()=>matchMedia("(max-width: 700px)").matches)?"640":kind==="hero"?"1280":"960")+".webp");
 }
});

test("coaching test series and plan manager are connected, restricted before sign-in",async({page})=>{await page.goto("/coaching");await page.getByRole("link",{name:/Test series management/}).click();await expect(page.getByRole("heading",{name:"Institute test series"})).toBeVisible();await expect(page.getByRole("button",{name:"Create draft series"})).toHaveCount(0);await page.goto("/admin/plans");for(const name of ["Free","Starter","Enterprise"])await expect(page.getByRole("heading",{name,exact:true})).toBeVisible();await expect(page.getByRole("button",{name:"Assign plan"})).toHaveCount(0);});

test("enterprise identity editor is connected and restricted before sign-in",async({page})=>{await page.goto("/coaching");await page.getByRole("link",{name:/Enterprise branding/}).click();await expect(page.getByRole("heading",{name:"Your school. Your coaching brand."})).toBeVisible();await expect(page.getByRole("button",{name:"Save institute identity"})).toHaveCount(0);});

test("academy shows one worked method and interactive reasoning",async({page})=>{await page.goto("/academy");await page.getByLabel("Subject",{exact:true}).selectOption("Math");await page.getByRole("searchbox").fill("percent reversal");await expect(page.getByRole("heading",{name:"Percent reversal"})).toBeVisible();await page.getByRole("radio").nth(1).check();await page.getByRole("button",{name:"Check reasoning"}).click();await expect(page.locator(".feedback")).toContainText("Correct.");await page.getByRole("searchbox").fill("not-a-real-method");await expect(page.getByRole("heading",{name:"No matching methods"})).toBeVisible();});

test("Academy science Hindi practice and subject filter",async({page})=>{await page.goto("/academy");await page.getByLabel("Subject",{exact:true}).selectOption("Physics");await page.getByLabel("Language / भाषा").selectOption("hi");await page.getByRole("searchbox").fill("समान त्वरण");await expect(page.getByRole("heading",{name:"समान त्वरण वाली गति"})).toBeVisible();await page.getByRole("radio").nth(1).check();await page.getByRole("button",{name:"Check reasoning"}).click();await expect(page.locator(".feedback")).toContainText("सही।");});

test("chapter map discloses missing coverage and opens the selected method",async({page})=>{await page.goto("/academy/chapters");await expect(page.getByText("Content pending").first()).toBeVisible();await page.getByRole("link",{name:/Motion with constant acceleration/}).click();await expect(page.getByRole("heading",{name:"Motion with constant acceleration"})).toBeVisible();await page.getByLabel("Language / भाषा").selectOption("hi");await expect(page.getByRole("heading",{name:"समान त्वरण वाली गति"})).toBeVisible();});

test("timed mock retains deadline and responses across reload, then reveals review",async({page})=>{await page.goto("/academy/mock");await page.getByLabel("Question count",{exact:true}).selectOption("5");await page.getByRole("button",{name:"Start mock"}).click();await expect(page.getByRole("heading",{name:"Question 1 of 5"})).toBeVisible();await page.getByRole("radio").first().check();await expect(page.getByText("1 answered",{exact:true})).toBeVisible();const before=await page.evaluate(()=>JSON.parse(sessionStorage.getItem("st-academy-mock-v1")).deadline);await page.reload();await expect(page.getByText("1 answered",{exact:true})).toBeVisible();expect(await page.evaluate(()=>JSON.parse(sessionStorage.getItem("st-academy-mock-v1")).deadline)).toBe(before);await expect(page.getByRole("heading",{name:"Mock results"})).toHaveCount(0);page.once("dialog",d=>d.accept());await page.getByRole("button",{name:"Submit mock"}).click();await expect(page.getByRole("heading",{name:"Mock results"})).toBeVisible();await expect(page.getByText(/4 unanswered/)).toBeVisible();});

test("pricing comparison and billing period use real quote values",async({page})=>{await page.goto("/pricing");await expect(page.getByRole("heading",{name:"Everything you need to compare"})).toBeVisible();await page.getByLabel("Estimate billing period").selectOption("1");await expect(page.locator('[data-tier="starter"] .amount')).toHaveText("₹499");await page.getByLabel("Estimate billing period").selectOption("12");await expect(page.locator('[data-tier="starter"] .amount')).toHaveText("₹5,988");await page.getByRole("button",{name:"Verify estimate"}).click();await expect(page.getByRole("status")).toContainText("Server estimate matches");});
test("mock preset, review mark and clear answer work across reload",async({page})=>{await page.goto("/academy/mock");await page.getByRole("button",{name:"Use Physics concept practice"}).click();await expect(page.getByLabel("Mock subject")).toHaveValue("Physics");await page.getByRole("button",{name:"Start mock"}).click();await page.getByRole("radio").first().check();await page.getByRole("button",{name:"Mark for review",exact:true}).click();await page.reload();await expect(page.getByRole("button",{name:"Remove review mark"})).toBeVisible();await page.getByRole("button",{name:"Clear answer"}).click();await expect(page.getByText("0 answered",{exact:true})).toBeVisible();});
test("academy student illustration loads and paper API validates settings",async({page})=>{await page.goto("/academy");const image=page.getByAltText("Illustration of a boy and girl studying together");await image.scrollIntoViewIfNeeded();await expect.poll(()=>image.evaluate(i=>i.complete&&i.naturalWidth>0)).toBe(true);const good=await page.request.post("/api/v2/coaching/paper",{data:{courses:["math"],count:3}});expect(good.ok()).toBe(true);expect((await good.json()).questions.length).toBe(3);expect((await page.request.post("/api/v2/coaching/paper",{data:{courses:["fake"],count:3}})).status()).toBe(400);});

test("chapter search opens a previously missing introductory lesson",async({page})=>{await page.goto("/academy/chapters");await page.getByLabel("Find a chapter").fill("Gravitation");await expect(page.getByRole("heading",{name:"Gravitation"})).toBeVisible();await page.getByText("Read the concept and example").click();await expect(page.getByRole("heading",{name:"Worked example"})).toBeVisible();});

test("institute assessment has clear authorized loading state",async({page})=>{await page.goto("/coaching/tests");await expect(page.getByRole("button",{name:"Load authorized test series"})).toBeVisible();});

test("paper import endpoint requires same-origin authorized access",async({page})=>{await page.goto("/coaching/tests");const response=await page.request.post("/api/v2/coaching/import",{headers:{"Content-Type":"application/pdf","Origin":"https://untrusted.invalid"},data:Buffer.from("%PDF-1.4 example")});expect(response.status()).toBe(403);});

test("global skill practice unlocks next level only after correct check and project reflection",async({page})=>{await page.goto("/skills");await expect(page.getByRole("heading",{name:"Verify AI answers"})).toBeVisible();await page.getByRole("button",{name:"Intermediate",exact:true}).click();await expect(page.getByText(/Complete the previous level's practice/)).toBeVisible();await page.getByRole("button",{name:"Previous level",exact:true}).click();await page.getByRole("radio").nth(1).check();await page.getByRole("button",{name:"Check understanding"}).click();await expect(page.getByText("Complete the project self-review to finish this level.")).toBeVisible();await page.getByRole("checkbox").check();await page.getByRole("button",{name:"Check understanding"}).click();await page.getByRole("button",{name:"Next level"}).click();await expect(page.getByRole("heading",{name:"Measure model quality"})).toBeVisible();await page.reload();await expect(page.getByText("1 of 30 practice levels completed on this device.")).toBeVisible();await page.getByLabel("Search skills").fill("Robotics");await page.getByRole("button",{name:/Robotics, IoT/}).click();await expect(page.getByRole("heading",{name:"Sense, compute, act"})).toBeVisible();});
