import MarketingPoster from "./marketing-poster";
import VisualArt from "./visual-art";
import Link from "next/link";
import {courses} from "../lib/courses.mjs";
import {courseMeta} from "../lib/curriculum.mjs";
const destinations=[
 {number:"01",label:"EXPERIMENT",title:"Financial intelligence",description:"Budget, borrowing and inflation",href:"/labs/finance",symbol:"₹",tone:"mint"},
 {number:"02",label:"BUILD",title:"Science & engineering",description:"Explore virtual experiments",href:"/labs/cross-subject",symbol:"∿",tone:"blue"},
 {number:"03",label:"DISCOVER",title:"AI & technology",description:"Understand future systems",href:"/future",symbol:"AI",tone:"violet"},
 {number:"04",label:"PRACTICE",title:"Real-world challenges",description:"Think, solve and explain",href:"/labs/practical",symbol:"↗",tone:"amber"}
];
const tools=[
 ["Personal learning mentor","Get hints and explanations for existing lessons.","/mentor","01"],
 ["Global knowledge","Explore original notes and authoritative references.","/knowledge","02"],
 ["Project portfolio","Document the work you actually attempt.","/student/portfolio","03"]
];
export default function Home(){
 const featured=["ai","money","science"].map(id=>courses.find(c=>c.id===id));
 return <>
 <section className="v3-hero home-hero" aria-labelledby="home-title">
 <div className="hero-copy"><p className="eyebrow hero-kicker"><span className="status-dot"/> THE FUTURE IS LEARNABLE</p>
 <h1 id="home-title">Learn beyond<br className="hero-break"/> the textbook.<br/><em>Build your future.</em></h1>
 <p className="lead">Understand the world, solve real problems and build practical skills in science, money, AI and technology — at your own pace.</p>
 <div className="actions hero-actions"><Link className="primary" href="/courses">Find your next skill <span aria-hidden="true">↗</span></Link><Link className="secondary" href="/labs">Try an interactive lab</Link></div>
 <p className="hero-note">Free to explore <span aria-hidden="true">·</span> No account required <span aria-hidden="true">·</span> Learn at your pace</p>
 <Link className="hero-knowledge-link" href="/knowledge">Global knowledge hub <span aria-hidden="true">→</span></Link>
 </div>
 <div className="hero-photo-stage"><MarketingPoster kind="hero" priority/></div>
 <div className="hero-visual hero-workbench">
 <div className="visual-top"><span>SMARTERTEENS / LEARNING STUDIO</span><span className="workbench-tag">EXPLORE</span></div>
 <div className="workbench-intro"><p>YOUR NEXT DISCOVERY</p><strong>Curiosity becomes capability.</strong></div>
 <div className="workbench-grid">{destinations.map(d=><Link key={d.href} href={d.href} className="workbench-card"><div className="workbench-card-top"><span className={"workbench-symbol "+d.tone} aria-hidden="true">{d.symbol}</span><span className="workbench-index">{d.number}</span></div><span className="workbench-label">{d.label}</span><strong>{d.title}</strong><small>{d.description}</small><span className="workbench-arrow" aria-hidden="true">↗</span></Link>)}</div>
 <div className="visual-bottom"><span>LEARN <b>→</b> APPLY <b>→</b> REFLECT</span><span>Self-paced learning</span></div>
 </div>
 </section>
 <section className="section v3-section home-metrics" aria-label="Learning at a glance"><div className="metric-grid"><div><strong>{courses.length}</strong><span>Learning pathways</span></div><div><strong>{courses.reduce((n,c)=>n+c.lessons.length,0)}</strong><span>Practice lessons</span></div><div><strong>5</strong><span>Practical learning tracks</span></div><div><strong>Free</strong><span>Self-paced mini courses</span></div></div></section>
 <section className="section v3-section home-block"><div className="section-head"><div><p className="eyebrow">EXPLORE YOUR INTERESTS</p><h2>Skills for a changing world.</h2></div><Link href="/courses">See all pathways →</Link></div><div className="course-grid">{featured.map(c=>{const [category,symbol,tone]=courseMeta[c.id];return <article className="course-card" key={c.id}><div className={"course-art "+tone}><VisualArt kind={c.id}/><span>{category}</span><b aria-hidden="true">{symbol}</b><i/></div><div className="course-body"><p className="eyebrow">{c.lessons.length} LESSONS · BEGINNER</p><h3>{c.title}</h3><p>{c.description}</p><Link className="course-link" href={"/course/"+c.id}>Explore pathway <span>→</span></Link></div></article>})}</div></section>
 <section className="section v3-section home-block"><div className="trust-panel"><div className="section-head"><div><p className="eyebrow">LEARN WITH CONFIDENCE</p><h2>Real practice. Transparent learning.</h2></div><Link href="/privacy">Privacy &amp; safety →</Link></div><div className="trust-grid">{[["01","Explore before signing in","Public courses and virtual labs are available without an account."],["02","Understand, not just memorize","Practice questions explain reasoning. Try different inputs in virtual labs."],["03","Know your sources","Original learning notes link to authoritative references."],["04","Control your progress","Manage practice history on this device; no public rankings."]].map(([n,t,d])=><article key={n}><span className="trust-number" aria-hidden="true">{n}</span><h3>{t}</h3><p>{d}</p></article>)}</div></div></section><section className="section v3-section home-block"><div className="section-head"><div><p className="eyebrow">THE SMARTER WAY TO LEARN</p><h2>Learn by doing, not just watching.</h2></div></div><div className="path-grid">{[["01","Discover","Find a skill you actually want to learn.","/courses"],["02","Experiment","Change inputs and see what happens in a lab.","/labs"],["03","Practice","Check your understanding and get explanations.","/diagnostic"],["04","Build","Apply ideas to a real-world mini project.","/missions"]].map(([n,t,d,url])=><Link href={url} className="path-step" key={n}><span>{n}</span><h3>{t} ↗</h3><p>{d}</p></Link>)}</div></section>
 <section className="section v3-section home-block"><div className="section-head"><div><p className="eyebrow">YOUR LEARNING TOOLKIT</p><h2>Make progress that means something.</h2></div></div><div className="toolkit-grid">{tools.map(([title,description,href,n])=><Link key={href} href={href} className="toolkit-card"><span className="eyebrow">{n} / LEARNING TOOL</span><h3>{title}</h3><p>{description}</p><span className="toolkit-arrow" aria-hidden="true">→</span></Link>)}</div></section>
 <section className="section v3-section home-block"><div className="home-duo"><article className="home-feature india-feature"><VisualArt kind="knowledge"/><p className="eyebrow">INDIA SKILLS MISSION</p><h2>Knowledge for everyday life.</h2><p>Explore mathematics, money safety, communication and emerging technology in English, Hindi or Hinglish.</p><Link className="primary" href="/india-skills">Start your skills mission →</Link></article><article className="home-feature future-feature"><VisualArt kind="future"/><p className="eyebrow">2030–2050 · FUTURE WORLD</p><h2>Understand what comes next.</h2><p>Explore space, clean energy, mobility, biotechnology and AI. Separate evidence from possible futures.</p><div className="actions"><Link className="primary" href="/skills">Start Global Skills Studio →</Link><Link className="secondary" href="/future">Explore Future World →</Link><Link className="secondary" href="/venture">Startup & Venture Studio →</Link></div></article></div></section>
 <section className="section v3-section home-block"><div className="poster-feature"><MarketingPoster kind="labs"/><div><p className="eyebrow">PRACTICE BEFORE THEORY</p><h2>Turn curiosity into experiments.</h2><p>Explore virtual science, engineering and practical financial challenges at your own pace.</p><Link className="primary" href="/labs">Explore interactive labs →</Link></div></div></section><section className="section v3-section home-block"><div className="institute-band"><div><p className="eyebrow">FOR EDUCATORS</p><h2>Focus on teaching, not paperwork.</h2><p>Explore the coaching institute pilot, role-scoped portals and educator tools.</p></div><Link className="secondary" href="/coaching">Explore coaching tools →</Link></div></section>
 </>;
}
