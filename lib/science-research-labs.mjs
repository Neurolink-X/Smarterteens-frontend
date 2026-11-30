function check(n,min,max){if(typeof n!=="number"||!Number.isFinite(n)||n<min||n>max)throw new RangeError("Outside simulation range");}
export function optics(f,u){check(f,5,50);check(u,1,150);const d=u-f;return d===0?{image:null,magnification:null,type:"at infinity"}:{image:f*u/d,magnification:-f/d,type:d>0?"real, inverted":"virtual, upright"};}
export function firstOrder(half,time){check(half,1,60);check(time,0,180);return 100*2**(-time/half);}
export function mendel(n){check(n,4,1000);if(!Number.isSafeInteger(n))throw new RangeError("Whole count required");return {AA:n/4,Aa:n/2,aa:n/4,dominant:n*.75};}
