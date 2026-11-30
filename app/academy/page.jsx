import Link from "next/link";
import VisualArt from "../visual-art";
import Academy from "./practice";
export const metadata={title:"Academy · Advanced methods | SmarterTeens"};
export default function Page(){return <section className="section v3-section"><div className="catalog-intro illustrated-intro"><VisualArt kind="math"/><p className="eyebrow">SMARTERTEENS ACADEMY</p><h1>Understand the method. Master the reasoning.</h1><p>Learn a useful method, see why it works, try a new problem and check your reasoning. Shortcuts are taught with their conditions, not as substitutes for understanding.</p><Link href="/courses">Explore foundations →</Link></div><Academy/></section>;}
