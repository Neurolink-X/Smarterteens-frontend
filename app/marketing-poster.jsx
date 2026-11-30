import VisualArt from "./visual-art";
const assets={hero:{large:1280,small:640,fallback:"knowledge"},labs:{large:960,small:640,fallback:"science"},mentor:{large:960,small:640,fallback:"mentor"},coaching:{large:960,small:640,fallback:"coaching"}};
const available=(process.env.NEXT_PUBLIC_ST_POSTERS??Object.keys(assets).join(",")).split(",");
export default function MarketingPoster({kind,priority=false}){
 const a=assets[kind];if(!a)return null;
 const ready=available.includes(kind);
 return <div className={"marketing-poster poster-"+kind} data-poster={kind} data-art={ready?"photo":"vector"}>{ready?<picture><source media="(max-width: 700px)" srcSet={"/posters/"+kind+"-"+a.small+".webp"}/><img className={priority?"hero-illustration poster-photo":"poster-photo"} src={"/posters/"+kind+"-"+a.large+".webp"} width={a.large} height={Math.round(a.large*941/1672)} alt="" aria-hidden="true" loading={priority?"eager":"lazy"} fetchPriority={priority?"high":"auto"} decoding="async"/></picture>:<VisualArt kind={a.fallback} hero={priority}/>}</div>;
}
