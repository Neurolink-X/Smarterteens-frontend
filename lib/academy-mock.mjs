import {methods,methodGroups} from "./academy-methods.mjs";
export const version="academy-mock-v1";
const original=methods.map(m=>({id:"method-"+m.id,method:m.id,subject:m.group,en:{question:m.question,options:m.options,why:m.why},hi:{question:m.hi.question,options:m.hi.options,why:m.hi.why},answer:m.answer}));
// Original parameterized questions: each variant has a distinct numerical scenario.
function numeric(id,method,subject,i,en,hi,correct,wrong,why,whyHi,unit=""){
 const pos=i%3,values=[...wrong];values.splice(pos,0,correct);if(new Set(values).size!==3)throw Error("Ambiguous option: "+id);
 const options=values.map(x=>String(x)+(unit?" "+unit:""));
 return {id:id+"-"+i,method,subject,en:{question:en,options,why},hi:{question:hi,options,why:whyHi},answer:pos};
}
const variants=[];
for(let i=1;i<=8;i++){
 const a=10+2*i,b=50+10*i,percent=a*b/100;
 variants.push(numeric("percent","percent-swap","Math",i,a+"% of "+b+"? ",b+" का "+a+"%?",percent,[percent+5,percent+10],a+" × "+b+" / 100 = "+percent,"प्रतिशत = "+a+" × "+b+" / 100 = "+percent));
 const n=10*i+5,s=n*n;
 variants.push(numeric("square","square-five","Math",i,"Find "+n+"².",n+"² निकालें।",s,[s-100,s+100],i+" × "+(i+1)+" × 100 +25 = "+s,i+" × "+(i+1)+" × 100 +25 = "+s));
 const m=i+2,force=m*(i+3);
 variants.push(numeric("force","newton","Physics",i,"A "+m+" kg object has net force "+force+" N. Acceleration?",m+" kg वस्तु पर कुल बल "+force+" N है। त्वरण?",i+3,[i+2,i+4],"F/m = "+force+"/"+m+" = "+(i+3),"F/m = "+force+"/"+m+" = "+(i+3),"m/s²"));
 const t=i+2,acc=2*i,d=acc*t*t/2;
 variants.push(numeric("distance","motion","Physics",i,"From rest, constant acceleration "+acc+" m/s² for "+t+" s. Distance?","विराम से "+acc+" m/s² समान त्वरण, "+t+" s में दूरी?",d,[d*2,d+acc],"s=½at² = "+d,"s=½at² = "+d,"m"));
 const freq=i+2,w=2*i,v=freq*w;
 variants.push(numeric("wave","waves","Physics",i,"A wave moves at "+v+" m/s with frequency "+freq+" Hz. Wavelength?","तरंग चाल "+v+" m/s, आवृत्ति "+freq+" Hz। तरंगदैर्ध्य?",w,[w+1,w+3],"λ=v/f="+w,"λ=v/f="+w,"m"));
 const oxygen=i+1;
 variants.push(numeric("mole","moles","Chemistry",i,"For the balanced equation 2H₂+O₂→2H₂O, how many moles H₂ correspond to "+oxygen+" mol O₂?","संतुलित समीकरण 2H₂+O₂→2H₂O में "+oxygen+" mol O₂ के लिए कितने mol H₂?",2*oxygen,[oxygen,3*oxygen],"Mole ratio is 2:1; result "+2*oxygen+".","मोल अनुपात 2:1, उत्तर "+2*oxygen+"।","mol"));
 const k=i+2;
 variants.push(numeric("ph","ph","Chemistry",i,"Ideal dilute solution [H⁺]=10^−"+k+" mol/L. Approximate pH?","आदर्श तनु विलयन [H⁺]=10^−"+k+" mol/L। लगभग pH?",k,[k-1,k+1],"−log₁₀(10^−"+k+")="+k,"−log₁₀(10^−"+k+")="+k));
 const input=100*i+900,output=input*(i+5)/100;
 variants.push(numeric("ecosystem","ecosystem","Biology",i,"An ecosystem level receives "+input+" energy units and transfers "+output+". Efficiency?","पोषण स्तर "+input+" ऊर्जा इकाई लेकर "+output+" आगे देता है। दक्षता?",i+5,[i+4,i+6],"100 × output/input = "+(i+5),"100 × निर्गत/आगत = "+(i+5),"%"));
 const total=20+i*4,dominant=total*3/4;
 variants.push(numeric("inheritance","genetics","Biology",i,"In a hypothetical Aa×Aa population of "+total+" offspring, what is the expected number with dominant phenotype under complete dominance?","पूर्ण प्रभाविता में Aa×Aa के "+total+" काल्पनिक संतानों में प्रभावी लक्षण वाली अपेक्षित संख्या?",dominant,[total/4,total/2],"Expected fraction 3/4; actual observations may vary.","अपेक्षित अंश 3/4; वास्तविक संख्या बदल सकती है।"));
 const aSet=20+i,bSet=12+i,overlap=5+i,union=aSet+bSet-overlap;
 variants.push(numeric("overlap","sets","Reasoning",i,"Set A has "+aSet+", B has "+bSet+", both "+overlap+". Union size?","A में "+aSet+", B में "+bSet+", दोनों में "+overlap+"। संघ?",union,[aSet+bSet,aSet+bSet+overlap],"Add sizes and subtract overlap once.","दोनों संख्याएँ जोड़ें, साझा भाग एक बार घटाएं।"));
 const initial=40+4*i,final=initial*1.25;
 variants.push(numeric("relative","data-table","Reasoning",i,"A value increases from "+initial+" to "+final+". Relative increase?","मान "+initial+" से "+final+" हुआ। सापेक्ष वृद्धि?",25,[20,50],"(new−old)/old ×100 =25%.","(नया−पुराना)/पुराना ×100=25%।","%"));
 const x=i+3;
 variants.push(numeric("roles","arrangements","Reasoning",i,"Choose two different people for two ordered roles from "+x+" people. Ways?"," "+x+" लोगों में से दो अलग क्रमबद्ध भूमिकाओं के लिए चुनाव कितने?",x*(x-1),[x*(x-1)/2,x*x],"First role "+x+" choices, second "+(x-1)+".","पहली भूमिका "+x+" विकल्प, दूसरी "+(x-1)+"।"));
}
export const questionBank=[...original,...variants];
const byId=new Map(questionBank.map(q=>[q.id,q]));
export const subjects=["All",...methodGroups];
export function makeMock(subject,count,random=Math.random){
 if(!subjects.includes(subject)||![5,10,20].includes(count))throw new RangeError("Invalid mock settings");
 const pool=questionBank.filter(q=>subject==="All"||q.subject===subject);
 if(pool.length<count)throw new RangeError("Not enough questions; choose a smaller test.");
 // Fisher–Yates, then prefer distinct concepts before using more variants.
 for(let i=pool.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];}
 const first=[],rest=[],seen=new Set();for(const q of pool){if(seen.has(q.method))rest.push(q);else{seen.add(q.method);first.push(q);}}
 return [...first,...rest].slice(0,count).map(q=>q.id);
}
export function startMock(subject,count,minutes,now=Date.now(),random=Math.random){
 if(![5,10,20,30].includes(minutes)||!Number.isSafeInteger(now)||now<0)throw new RangeError("Invalid duration");
 return {version,subject,ids:makeMock(subject,count,random),started:now,deadline:now+minutes*60000,answers:{},submitted:null};
}
export function validateMock(s){
 if(!s||s.version!==version||!subjects.includes(s.subject)||!Array.isArray(s.ids)||![5,10,20].includes(s.ids.length)||new Set(s.ids).size!==s.ids.length||s.ids.some(id=>!byId.has(id)||(s.subject!=="All"&&byId.get(id).subject!==s.subject))||!Number.isSafeInteger(s.started)||s.started<0||!Number.isSafeInteger(s.deadline)||![5,10,20,30].includes((s.deadline-s.started)/60000)||!s.answers||typeof s.answers!=="object"||Array.isArray(s.answers)||Object.keys(s.answers).some(id=>!s.ids.includes(id)||!Number.isInteger(s.answers[id])||s.answers[id]<0||s.answers[id]>2)||!(s.submitted===null||Number.isSafeInteger(s.submitted)&&s.submitted>=s.started&&s.submitted<=s.deadline))return null;
 return s;
}
export function finalizeMock(s,now=Date.now()){if(!validateMock(s))throw new RangeError("Invalid attempt");return s.submitted!==null?s:{...s,submitted:Math.max(s.started,Math.min(now,s.deadline))};}
export function recordAnswer(s,id,value,now=Date.now()){if(!validateMock(s)||s.submitted!==null||now>=s.deadline||!s.ids.includes(id)||!Number.isInteger(value)||value<0||value>2)throw new RangeError("Attempt unavailable");return {...s,answers:{...s.answers,[id]:value}};}
export function mockResult(s){if(!validateMock(s)||s.submitted===null)throw new RangeError("Submit first");const rows=s.ids.map(id=>{const q=byId.get(id),chosen=s.answers[id];return {q,chosen,correct:chosen===q.answer};});return {total:rows.length,correct:rows.filter(x=>x.correct).length,unanswered:rows.filter(x=>x.chosen===undefined).length,rows};}
export function question(id){return byId.get(id);}

export function clearAnswer(s,id,now=Date.now()){if(!validateMock(s)||s.submitted!==null||now>=s.deadline||!s.ids.includes(id))throw new RangeError("Attempt unavailable");const answers={...s.answers};delete answers[id];return {...s,answers};}

export const practicePresets=[{id:"math",title:"Quantitative aptitude",subject:"Math",count:10,minutes:20,penalty:0.25},{id:"reasoning",title:"Logical reasoning",subject:"Reasoning",count:10,minutes:20,penalty:0.25},{id:"physics",title:"Physics concept practice",subject:"Physics",count:10,minutes:20,penalty:1/3},{id:"chemistry",title:"Chemistry concept practice",subject:"Chemistry",count:10,minutes:20,penalty:1/3},{id:"biology",title:"Biology concept practice",subject:"Biology",count:10,minutes:20,penalty:1/3},{id:"mixed",title:"Mixed competitive foundations",subject:"All",count:20,minutes:30,penalty:0.25},{id:"technology",title:"AI and technology basics",subject:"Technology",count:5,minutes:10,penalty:0}].filter(p=>questionBank.filter(q=>p.subject==="All"||q.subject===p.subject).length>=p.count);
export function practiceScore(result,penalty=0){if(![0,0.25,1/3,1].includes(penalty)||!Number.isInteger(result.total)||!Number.isInteger(result.correct)||!Number.isInteger(result.unanswered)||result.correct<0||result.unanswered<0||result.correct+result.unanswered>result.total)throw new RangeError("Invalid marking");const incorrect=result.total-result.correct-result.unanswered;return {incorrect,score:result.correct-incorrect*penalty};}
