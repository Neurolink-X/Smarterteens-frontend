import test from "node:test";import assert from "node:assert/strict";import {tiers,seriesAction} from "../lib/test-series.mjs";
const id="10000000-0000-4000-8000-000000000001";
test("tiers and validated question snapshot",()=>{assert.deepEqual(tiers.map(t=>t.id),["free","starter","enterprise"]);const v=seriesAction({action:"create",title:"Practice series",batch:id,fee:15000,courses:["money"],count:3});assert.equal(v.questions.length,3);assert.equal(v.questions[0].answer,1);assert.throws(()=>seriesAction({...v,courses:["money"],count:20}),RangeError);assert.throws(()=>seriesAction({action:"submit",series:id,learner:id,answers:[0,1,3]}),RangeError);assert.throws(()=>seriesAction({action:"assign",institute:id,tier:"business",revision:0}),RangeError);});

test("opening and invoicing require both series and learner IDs",()=>{assert.throws(()=>seriesAction({action:"open",series:id}),RangeError);assert.equal(seriesAction({action:"invoice",series:id,learner:id}).learner,id);});

import {brandInput} from "../lib/institute-brand.mjs";
test("enterprise has no fixed series cap; branding rejects unsupported formats",()=>{assert.equal(tiers.find(t=>t.id==="enterprise").limit,null);const x={name:"Example School",headline:"Learn together",theme:"forest",logo:"",revision:0};assert.equal(brandInput(x).name,x.name);assert.throws(()=>brandInput({...x,logo:"https://other.example/logo.png"}),RangeError);assert.throws(()=>brandInput({...x,theme:"url(evil)"}),RangeError);});

import {readFileSync} from "node:fs";
test("SQL migration function delimiters and logo regex are intact",()=>{const sql=readFileSync(new URL("../db/test-series.sql",import.meta.url),"utf8");assert.equal((sql.match(/\$\$/g)||[]).length,12);assert.doesNotMatch(sql,/ as \$(?!\$)|end \$;/);assert.ok(sql.includes("={0,2}$' then raise exception 'Invalid logo'"));});

import {buildPaper} from "../lib/paper-builder.mjs";
test("reviewed paper IDs match the server-generated snapshot",()=>{const input={action:"create",title:"Reviewed practice",batch:id,fee:0,courses:["money"],count:3};const reviewedIds=buildPaper(input.courses,input.count).map(q=>q.id);assert.equal(seriesAction({...input,reviewedIds}).questions.length,3);assert.throws(()=>seriesAction({...input,reviewedIds:[...reviewedIds].reverse()}));});

test("timed series and analytics requests validate duration",()=>{const b={action:"create",title:"Timed practice",batch:id,fee:0,courses:["money"],count:3};assert.equal(seriesAction({...b,duration_minutes:30}).duration_minutes,30);assert.equal(seriesAction(b).duration_minutes,0);assert.throws(()=>seriesAction({...b,duration_minutes:241}));assert.throws(()=>seriesAction({...b,duration_minutes:"30"}));assert.deepEqual(seriesAction({action:"analytics"}),{action:"analytics"});});
