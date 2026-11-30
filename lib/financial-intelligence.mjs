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
