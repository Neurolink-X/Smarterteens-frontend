import VisualArt from "../visual-art";
import Link from "next/link";
import {knowledge} from "../../lib/knowledge-hub.mjs";
import KnowledgeSearch from "./search";
import SectorPathways from "../sector-pathways";
import LearningResources from "../learning-resources";
import PracticalRules from "../practical-rules";
export const metadata={title:"Global Knowledge Hub | SmarterTeens"};
export default function Knowledge(){return <section className="section v3-section"><div className="catalog-intro illustrated-intro"><VisualArt kind="knowledge"/><p className="eyebrow">GLOBAL KNOWLEDGE HUB</p><h1>Understand the world. Build your skills.</h1><p>Explore simple explanations, real examples and practical tasks across science, business, technology and life skills.</p><div className="knowledge-links"><Link className="primary" href="/mentor">Get guided learning</Link><Link className="secondary" href="/academy">Academy methods</Link><a href="#practical-rules">Practical rules →</a><a href="#learning-resources">Global study resources →</a></div></div><KnowledgeSearch initial={knowledge}/><PracticalRules/><SectorPathways/><LearningResources/><details className="academy-extension"><summary>About the learning material</summary><p>Original supplementary notes and practice tasks; independent educator review is pending. Study collections are starting points, not claim-level citations. Check original sources before relying on a claim.</p></details></section>;}
