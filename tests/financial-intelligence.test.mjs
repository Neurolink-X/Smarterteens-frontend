import test from "node:test";
import assert from "node:assert/strict";
import {monthlyBudget,loanExample,purchasingPower} from "../lib/financial-intelligence.mjs";
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7, a+" != "+b);
test("budget reconciles and distinguishes shortfall from unused cash",()=>{
 assert.deepEqual(monthlyBudget(10000,6000,2000,1000),{balance:1000,shortfall:0,unallocated:1000,reserveMonths:1/6});
 assert.equal(monthlyBudget(1000,1000,500,100).shortfall,600);
 assert.equal(monthlyBudget(0,0,0,0).reserveMonths,null);
});
test("loan zero-rate and reducing balance cases",()=>{
 assert.deepEqual(loanExample(24000,0,12),{monthly:2000,total:24000,interest:0});
 const l=loanExample(1000,12,1);near(l.monthly,1010);near(l.interest,10);
 const a=loanExample(24000,12,12),b=loanExample(24000,12,24);
 near(a.monthly,2132.3709282802);assert.ok(b.monthly<a.monthly&&b.interest>a.interest);
 near(loanExample(0,30,120).total,0);
});
test("compound growth and purchasing power",()=>{
 const x=purchasingPower(10000,10,10,2);near(x.simple,12000);near(x.compound,12100);near(x.real,10000);
 assert.ok(purchasingPower(10000,2,6,5).real<10000);
 assert.deepEqual(purchasingPower(0,30,30,30),{simple:0,compound:0,real:0});
});
test("invalid values are rejected before arithmetic",()=>{
 for(const v of [NaN,Infinity,-1,0.5,"10",1000001])assert.throws(()=>monthlyBudget(v,0,0,0),RangeError);
 for(const v of [0,121,1.5])assert.throws(()=>loanExample(100,5,v),RangeError);
 assert.throws(()=>loanExample(100,31,1),RangeError);
 assert.throws(()=>purchasingPower(100,5,-1,1),RangeError);
 assert.throws(()=>purchasingPower(100,5,5,31),RangeError);
});

import {reconcileLedger,amortization,portfolioScenario,classroomTax} from "../lib/financial-intelligence.mjs";
test("ledger, amortization, risk and tax models",()=>{
 assert.deepEqual(reconcileLedger(1000,[{kind:"debit",amount:200}],800),{balance:800,difference:0,matched:true});
 assert.throws(()=>reconcileLedger(1000,[{kind:"bad",amount:10}],800),RangeError);
 for(const [p,r,m] of [[24000,12,12],[24000,0,12],[1000000,30,120],[0,0,1]]){const s=amortization(p,r,m,100);assert.equal(s.rows.at(-1).balance,0);assert.equal(s.rows.length,m);near(s.rows.reduce((n,x)=>n+x.principal,0),p);assert.ok(Math.abs(s.total-loanExample(p,r,m).total-100)<1e-5);}
 near(portfolioScenario(10000,50,-20,10).ending,9500);
 assert.throws(()=>portfolioScenario(100,101,0,0),RangeError);
 assert.deepEqual(classroomTax(500,10),{tax:50,total:550});
});
