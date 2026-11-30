"use client";
import {useState} from "react";
import Link from "next/link";
import SectorCompetency from "./sector-competency";
import IndustryOpportunities from "./industry-opportunities";
import {sectors,sectorSearch} from "../lib/sector-learning.mjs";
export default function SectorPathways({initialQuery="",research=false}){
 const [query,Q]=useState(initialQuery),[selected,S]=useState("");const items=sectorSearch(research?initialQuery:query),active=items.find(s=>s.id===selected)||items[0];
 return <section className="lab sector-pathways"><p className="eyebrow">{research?"RESEARCH WORKBENCH · NOT LIVE FINDINGS":"STARTER TO ADVANCED · PROJECT BASED"}</p><h2>{research?"Investigate a business opportunity":"Build expertise in your sector"}</h2><p>{research?"Use these original investigation guides to gather your own evidence. They are not current market reports.":"Choose a sector, master a concept, compare alternatives and produce evidence of your skills."}</p>
 {!research&&<label className="field">Find a sector<input type="text" value={query} onChange={e=>{Q(e.target.value);S("");}} placeholder="Commerce, science, design, finance…"/></label>}
 {active?<><label className="field">Choose a pathway<select value={active.id} onChange={e=>S(e.target.value)}>{items.map(s=><option key={s.id} value={s.id}>{s.title}</option>)}</select></label><h3>{active.title}</h3><div className="sector-steps"><div><strong>1 · Foundation</strong><p>{active.foundation}</p><p>{active.example}</p></div><div><strong>2 · Advanced analysis</strong><p>{active.advanced}</p></div><div><strong>3 · Real-world project</strong><p>{active.project}</p></div><div><strong>4 · Demonstrate competence</strong><p>{active.proof}</p></div></div><details><summary>Primary research starting points</summary>{active.sources.map(([name,url])=><p key={url}><a href={url} target="_blank" rel="noopener noreferrer">{name} ↗</a></p>)}<p>Check the original publication date and relevance before relying on any claim.</p></details><IndustryOpportunities key={active.id} sector={active}/>{!research&&<SectorCompetency key={active.id} sector={active}/>}<Link href={active.route}>Continue practical learning →</Link></>:<div><p>No exact pathway yet. Break your topic into customer, problem, existing alternatives, costs, evidence and a small test.</p><Link href="/venture">Open Venture Studio →</Link></div>}</section>;
}
