import test from "node:test";import assert from "node:assert/strict";
import {knowledge,knowledgeSearch} from "../lib/knowledge-hub.mjs";
import {mentorResponse} from "../lib/guided-mentor.mjs";
import {saveEvidence,normalizePortfolio} from "../lib/project-portfolio.mjs";
import {courses} from "../lib/courses.mjs";
test("knowledge entries have stable ids, source URLs, dates and course links",()=>{assert.equal(new Set(knowledge.map(x=>x.id)).size,knowledge.length);for(const k of knowledge){assert.equal(new URL(k.url).protocol,"https:");assert.ok(courses.some(c=>c.id===k.course));assert.ok(k.example&&k.task&&k.checked);}assert.equal(knowledgeSearch("Science","climate").length,1);assert.throws(()=>knowledgeSearch("unknown",""),RangeError);});
test("mentor is constrained to existing lessons and supported modes",()=>{for(const c of courses)for(const l of c.lessons)for(const mode of ["hint","practice","concept","explain"]){const d=mentorResponse(c.id,l.id,mode);assert.equal(d.engine,"curated-guidance");assert.ok(d.text);assert.equal(d.lessonId,l.id);}assert.throws(()=>mentorResponse("money","cost","freeform"),RangeError);});
test("portfolio validates, trims, deduplicates and rejects unknown projects",()=>{const x={course:"money",goal:" Test goal ",method:"Trial method",result:"Recorded result",reflection:"Improve method"};let a=saveEvidence([],x);assert.equal(a[0].goal,"Test goal");assert.equal(saveEvidence(a,{...x,result:"New result"}).length,1);assert.deepEqual(normalizePortfolio([{...x,course:"unknown"}]),[]);assert.throws(()=>saveEvidence(a,{...x,goal:""}),RangeError);});

test("multi-word knowledge search ignores spacing and supports example terms",()=>{assert.equal(knowledgeSearch("Technology","  HTML   labels ").length,1);assert.equal(knowledgeSearch("Engineering","virtual circuit").length,1);});

test("commerce and non-technology notes are discoverable with linked foundations",()=>{assert.equal(knowledgeSearch("Commerce","contribution margin")[0].id,"commerce-unit-economics");assert.equal(knowledgeSearch("Business","cash flow")[0].id,"cash-forecast");assert.ok(knowledgeSearch("Research","controlled").length);});

test("knowledge commerce aliases, learning skills, and guided steps work",()=>{assert.ok(knowledgeSearch("","e-commerce").some(k=>k.id==="commerce-unit-economics"));assert.ok(knowledgeSearch("Learning skills","recall").length);const r=mentorResponse("money","cost","concept");assert.ok(r.steps.length>=3&&r.example);assert.ok(mentorResponse("money","cost","hint").question);});
