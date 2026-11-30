import {createHash,timingSafeEqual} from "node:crypto";
export const discoverySources=[
  {
    "id": "pib",
    "region": "India",
    "name": "Press Information Bureau",
    "kind": "policy",
    "format": "rss",
    "endpoint": "https://pib.gov.in/RssMain.aspx?ModId=6&Lang=1&Regid=1",
    "hosts": [
      "pib.gov.in",
      "www.pib.gov.in"
    ],
    "home": "https://www.pib.gov.in/ViewRss.aspx?lang=1&reg=1"
  },
  {
    "id": "nsf-news",
    "region": "USA",
    "name": "National Science Foundation research",
    "kind": "research",
    "format": "rss",
    "endpoint": "https://www.nsf.gov/rss/rss_www_news.xml",
    "hosts": [
      "www.nsf.gov",
      "nsf.gov"
    ],
    "home": "https://www.nsf.gov/rss"
  },
  {
    "id": "nsf-funding",
    "region": "USA",
    "name": "National Science Foundation funding",
    "kind": "funding",
    "format": "rss",
    "endpoint": "https://www.nsf.gov/rss/rss_www_funding_pgm_annc_inf.xml",
    "hosts": [
      "www.nsf.gov",
      "nsf.gov"
    ],
    "home": "https://www.nsf.gov/rss"
  },
  {
    "id": "eu",
    "region": "European Union",
    "name": "European Commission research and innovation",
    "kind": "research",
    "format": "rss",
    "endpoint": "https://research-and-innovation.ec.europa.eu/node/2/rss_en?f%5B0%5D=topic_topic%3A150",
    "hosts": [
      "research-and-innovation.ec.europa.eu",
      "ec.europa.eu"
    ],
    "home": "https://research-and-innovation.ec.europa.eu/news/stay-connected_en"
  },
  {
    "id": "qwen",
    "region": "China",
    "name": "Alibaba Qwen technical releases",
    "kind": "technology",
    "format": "github",
    "endpoint": "https://api.github.com/repos/QwenLM/Qwen3/releases?per_page=15",
    "hosts": [
      "github.com"
    ],
    "prefix": "/qwenlm/qwen3/releases/",
    "home": "https://github.com/QwenLM/Qwen3",
    "context": "AI model release"
  },
  {
    "id": "deepseek",
    "region": "China",
    "name": "DeepSeek technical releases",
    "kind": "technology",
    "format": "github",
    "endpoint": "https://api.github.com/repos/deepseek-ai/DeepSeek-R1/releases?per_page=15",
    "hosts": [
      "github.com"
    ],
    "prefix": "/deepseek-ai/deepseek-r1/releases/",
    "home": "https://github.com/deepseek-ai/DeepSeek-R1",
    "context": "AI model release"
  }
];
const rules=[["AI & digital","\\b(ai|artificial intelligence|machine learning|data center|data centre|cybersecurity|robotics|automation|quantum)\\b","Test a narrow Indian industry workflow; compare error rate, cost and existing alternatives.","Model reliability, privacy, licensing and crowded generic tools."],["Energy & climate","\\b(energy storage|battery|batteries|grid|hydrogen|solar|renewable|critical mineral|recycling|climate|industrial heat)\\b","Interview industrial buyers and validate a measurable operating-cost or reliability improvement.","Capital, qualification cycles, safety and fluctuating input costs."],["Electronics & manufacturing","\\b(semiconductor|chip|chips|electronics|advanced manufacturing|manufacturing|precision|materials|photonics|sensor|sensors)\\b","Find one component, test or quality bottleneck; seek three comparable industrial buyer requirements.","Certification, supplier access, capital and long procurement cycles."],["Food & biotech","\\b(biotech|biotechnology|biomanufacturing|fermentation|bioeconomy|food processing|food safety|ingredient|ingredients|agriculture|agricultural|crop|crops|cold chain|biological)\\b","Ask ingredient buyers or qualified research teams for specifications; check classification and sample quality.","Regulation, scale-up, batch consistency, shelf life and claims."],["Infrastructure & logistics","\\b(water|wastewater|logistics|supply chain|transport|infrastructure|construction|urban|freight)\\b","Measure a recurring service or supply-chain failure and design a small paid pilot.","Local adoption, safety, service quality and working capital."],["Research commercialization","\\b(technology transfer|commerciali[sz]ation|licensing|patent|patents|deep tech|research infrastructure|innovation procurement|e[ -]?commerce|online retail|digital commerce|retail marketplace|startup|startups|entrepreneurship|msme)\\b","Ask the rights holder or programme owner about terms, technical maturity and buyer evidence.","Rights, eligibility, technical validation and funding dependence."]];
const impact=/\b(fund(?:ing|s|ed)?|award(?:s|ed)?|invest(?:ment|s|ed)?|commerciali[sz](?:ation|e|ed)|pilot|production|manufactur(?:ing|er|ers)|deployment|launch(?:es|ed)?|licen[cs](?:e|ing)|breakthrough|develop(?:s|ed|ment)?|research|grant(?:s)?|innovation|program(?:me)?|mission|initiative|procurement|scale|facility|facilities|contract|release|capacity|technology transfer|demonstration|prototype|partnership|opens|approved|policy)\b/i;
const noise=/\b(webinar|birthday|anniversary|condolence|greetings|inaugurates exhibition|sports|cultural festival|vacancy|job opening|appointment|obituary|quiz|celebration)\b/i;
const hash=x=>createHash("sha256").update(x).digest("hex");
function clean(x){return String(x??"").replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,"$1").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/<[^>]*>/g," ").replace(/[\u0000-\u001f\u007f]/g," ").replace(/\s+/g," ").trim().slice(0,240);}
const tag=(item,name)=>(item.match(new RegExp("<"+name+"(?:\\s[^>]*)?>([\\s\\S]*?)</"+name+">","i"))||[])[1]||"";
function canonical(value,source){try{const u=new URL(String(value).replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,"$1").replace(/&amp;/g,"&").trim());if(u.protocol!=="https:"||u.username||u.password||u.port||!source.hosts.includes(u.hostname)||source.prefix&&!u.pathname.toLowerCase().startsWith(source.prefix))return null;u.hash="";for(const k of [...u.searchParams.keys()])if(/^utm_|^(fbclid|gclid)$/i.test(k))u.searchParams.delete(k);u.searchParams.sort();return u.href.length<=1000?u.href:null;}catch{return null;}}
export function parseDiscoveryPayload(source,body){if(typeof body!=="string"||body.length>1000000)throw RangeError("Invalid payload");if(source.format==="github"){const rows=JSON.parse(body);if(!Array.isArray(rows))throw RangeError("Invalid releases");return rows.slice(0,40).filter(x=>x&&!x.draft&&!x.prerelease).map(x=>({title:x.name||x.tag_name,link:x.html_url,date:x.published_at}));}if(!/<rss\b/i.test(body)||/<!DOCTYPE|<!ENTITY/i.test(body))throw RangeError("Invalid RSS");return [...body.matchAll(/<item(?:\s[^>]*)?>([\s\S]*?)<\/item>/gi)].slice(0,80).map(m=>({title:tag(m[1],"title"),link:tag(m[1],"link"),date:clean(tag(m[1],"pubDate")||tag(m[1],"dc:date"))}));}
export function qualifyDiscovery(source,rows,now=new Date()){const ts=now.getTime();return rows.flatMap(x=>{const title=clean(x.title),url=canonical(x.link,source),date=Date.parse(x.date),text=title+" "+(source.context||"");if(title.length<8||!url||!Number.isFinite(date)||date>ts||date<ts-45*86400000||noise.test(title)||!impact.test(text))return [];const rule=rules.find(r=>new RegExp(r[1],"i").test(text));if(!rule)return [];const normalized=title.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim();return [{id:hash(url),fingerprint:hash(normalized),title,url,published_at:new Date(date).toISOString(),source_id:source.id,source_name:source.name,region:source.region,kind:source.kind,category:rule[0]}];});}
export function dedupeDiscovery(rows){const ids=new Set(),titles=new Set();return [...rows].sort((a,b)=>b.published_at.localeCompare(a.published_at)||a.id.localeCompare(b.id)).filter(x=>{if(ids.has(x.id)||titles.has(x.fingerprint))return false;ids.add(x.id);titles.add(x.fingerprint);return true;}).slice(0,100);}
export function opportunityGuide(category){const r=rules.find(x=>x[0]===category);return r?{first:r[2],risk:r[3]}:null;}
export function cronAuthorized(header,secret){if(typeof secret!=="string"||secret.length<32||typeof header!=="string")return false;const a=Buffer.from(header),b=Buffer.from("Bearer "+secret);return a.length===b.length&&timingSafeEqual(a,b);}
export async function fetchDiscovery(fetcher=fetch,now=new Date()){const all=await Promise.all(discoverySources.map(async source=>{try{const response=await fetcher(source.endpoint,{headers:{Accept:source.format==="github"?"application/vnd.github+json":"application/rss+xml, application/xml, text/xml","User-Agent":"SmarterTeens-research/1.0"},redirect:"error",cache:"no-store",signal:AbortSignal.timeout(10000)});if(!response.ok||!response.body)throw Error("Unavailable");const reader=response.body.getReader();let size=0,body="";const decoder=new TextDecoder();try{while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>1000000){await reader.cancel();throw Error("Oversize");}body+=decoder.decode(value,{stream:true});}body+=decoder.decode();}finally{reader.releaseLock();}return {id:source.id,status:"available",rows:qualifyDiscovery(source,parseDiscoveryPayload(source,body),now)};}catch{return {id:source.id,status:"unavailable",rows:[]};}}));return {checked_at:now.toISOString(),sources:all.map(x=>({id:x.id,status:x.status,accepted:x.rows.length})),rows:dedupeDiscovery(all.flatMap(x=>x.rows))};}
