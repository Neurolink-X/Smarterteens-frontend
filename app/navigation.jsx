"use client";
import {useEffect,useRef,useState} from "react";
import Link from "next/link";
import {usePathname} from "next/navigation";
const links=[["Courses","/courses"],["Future labs","/labs"],["Future world","/future"],["India skills","/india-skills"],["Practice","/diagnostic"],["Projects","/missions"],["Coaching","/coaching"],["Pricing","/pricing"]];
function active(path,url){return path===url||(url==="/courses"&&path.startsWith("/course/"))||(url==="/labs"&&path.startsWith("/labs/"))||(url==="/coaching"&&(path.startsWith("/coaching/")||path==="/portal"||path==="/workspace"))||(url==="/student"&&path.startsWith("/student/"));}
export default function Navigation(){
 const [open,setOpen]=useState(false),path=usePathname(),toggle=useRef(null);
 useEffect(()=>{setOpen(false);},[path]);
 useEffect(()=>{if(!open)return;const close=e=>{if(e.key==="Escape"){setOpen(false);toggle.current?.focus();}};window.addEventListener("keydown",close);return()=>window.removeEventListener("keydown",close);},[open]);
 return <header className="site-header"><div className="header-inner"><Link className="brand" href="/" onClick={()=>setOpen(false)}><span className="brand-mark" aria-hidden="true">S</span>Smarter<span>Teens</span></Link><button ref={toggle} type="button" className="menu-toggle secondary" aria-expanded={open} aria-controls="site-navigation" onClick={()=>setOpen(v=>!v)}>{open?"Close":"Menu"}<span className="menu-glyph" aria-hidden="true">{open?"×":"☰"}</span></button><nav id="site-navigation" className={open?"nav-open":""} aria-label="Main navigation">{links.map(([name,url])=><Link key={url} href={url} aria-current={active(path,url)?"page":undefined} onClick={()=>setOpen(false)}>{name}</Link>)}<Link className="nav-cta" href="/student" aria-current={active(path,"/student")?"page":undefined} onClick={()=>setOpen(false)}>My learning ↗</Link></nav></div></header>;
}
