// Illustrative, local-only learning models. Currency inputs are whole INR.
function integer(n,min,max){if(!Number.isSafeInteger(n)||n<min||n>max)throw new RangeError("Invalid financial lab input");return n;}
const money=n=>integer(n,0,1000000);
const rate=n=>integer(n,0,30);
export function monthlyBudget(income,needs,wants,reserve){
 [income,needs,wants,reserve].forEach(money);
 const balance=income-needs-wants-reserve;
 return {balance,shortfall:Math.max(0,-balance),unallocated:Math.max(0,balance),reserveMonths:needs===0?null:reserve/needs};
}
export function loanExample(principal,annualRate,months){
 money(principal);rate(annualRate);integer(months,1,120);
 const r=annualRate/1200;
 const monthly=r===0?principal/months:principal*r/(-Math.expm1(-months*Math.log1p(r)));
 const total=monthly*months;
 return {monthly,total,interest:Math.max(0,total-principal)};
}
export function purchasingPower(principal,annualGrowth,annualInflation,years){
 money(principal);rate(annualGrowth);rate(annualInflation);integer(years,1,30);
 const simple=principal*(1+annualGrowth/100*years);
 const compound=principal*Math.pow(1+annualGrowth/100,years);
 return {simple,compound,real:compound/Math.pow(1+annualInflation/100,years)};
}

export function reconcileLedger(opening,entries,statement){
 money(opening);money(statement);
 if(!Array.isArray(entries)||entries.length>100)throw new RangeError("Invalid ledger");
 let balance=opening;
 for(const e of entries){if(!e||!["credit","debit"].includes(e.kind))throw new RangeError("Invalid entry");money(e.amount);balance+=(e.kind==="credit"?1:-1)*e.amount;}
 return {balance,difference:statement-balance,matched:statement===balance};
}
export function amortization(principal,annualRate,months,fee=0){
 money(fee);const {monthly}=loanExample(principal,annualRate,months);let balance=principal;const rows=[];
 for(let month=1;month<=months;month++){const interest=balance*annualRate/1200;const paid=month===months?balance:Math.min(balance,Math.max(0,monthly-interest));balance=Math.max(0,balance-paid);rows.push({month,interest,principal:paid,payment:paid+interest,balance});}
 return {rows,total:principal+fee+rows.reduce((n,x)=>n+x.interest,0)};
}
export function portfolioScenario(amount,allocation,a,b){
 money(amount);integer(allocation,0,100);integer(a,-100,100);integer(b,-100,100);
 const ending=amount*(allocation/100*(1+a/100)+(1-allocation/100)*(1+b/100));return {ending,change:ending-amount};
}
export function classroomTax(base,r){money(base);integer(r,0,100);return {tax:base*r/100,total:base+base*r/100};}
