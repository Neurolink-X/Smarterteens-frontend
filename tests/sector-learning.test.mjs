import test from "node:test";import assert from "node:assert/strict";import {sectors,sectorSearch,matchesResearch} from "../lib/sector-learning.mjs";
test("commerce aliases find an original investigation pathway",()=>{for(const q of ["E-commerce","ecommerce","e commerce","online store"])assert.ok(sectorSearch(q).some(s=>s.id==="commerce"));assert.equal(matchesResearch("E-commerce","ecommerce policy"),true);assert.equal(sectorSearch("zzzznonexistent").length,0);});
test("every pathway has a project, assessment evidence and HTTPS primary directories",()=>{assert.equal(new Set(sectors.map(s=>s.id)).size,sectors.length);for(const s of sectors){assert.ok(s.foundation&&s.advanced&&s.project&&s.proof);assert.ok(s.sources.every(([,u])=>new URL(u).protocol==="https:"));}});

test("normalization preserves ordinary letters and Hindi combining marks",()=>{assert.ok(matchesResearch("online store","Online store setup"));assert.ok(matchesResearch("हिंदी","हिंदी सीखें"));});
