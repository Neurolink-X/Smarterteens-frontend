import VisualArt from "../visual-art";
import Link from "next/link";
import {knowledge} from "../../lib/knowledge-hub.mjs";
import KnowledgeSearch from "./search";
import SectorPathways from "../sector-pathways";
export const metadata={title:"Global Knowledge Hub | SmarterTeens"};
export default function Knowledge(){return <section className="section v3-section"><div className="catalog-intro illustrated-intro"><VisualArt kind="knowledge"/><p className="eyebrow">GLOBAL KNOWLEDGE HUB</p><h1>Learn from evidence.</h1><p>Original learning notes and practical tasks, with reference links or explicitly labelled research directories. Not independently educator-certified. Read the original before citing a claim.</p><div className="actions"><Link href="/mentor">Get guided learning →</Link><Link href="/academy">Academy methods →</Link></div></div><KnowledgeSearch initial={knowledge}/><SectorPathways/></section>;}
