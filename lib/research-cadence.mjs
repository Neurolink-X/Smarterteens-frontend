// Calendar schedule: 1st and 16th at 03:00 UTC. Month lengths make the gap 13–16 days.
export const RESEARCH_CACHE_SECONDS=15*24*60*60;
export function researchSlot(date){if(!(date instanceof Date)||!Number.isFinite(+date))return null;return date.toISOString().slice(0,7)+(date.getUTCDate()<16?"-01":"-16");}
export function alreadyAttempted(lastAttempt,now=new Date()){const prior=new Date(lastAttempt||NaN);return Number.isFinite(+prior)&&+prior<=+now&&researchSlot(prior)===researchSlot(now);}
