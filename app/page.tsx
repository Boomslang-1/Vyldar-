import { pub } from "@/lib/supabase";import ProductCard from "@/components/ProductCard";
export const revalidate=60;
export default async function Home(){const {data}=await pub().from("products").select("*").order("created_at",{ascending:false});const all=data||[];
 const sec=(id:string,t:string,l:any[])=><section id={id}><h2 style={{padding:"5vw 5vw 0",letterSpacing:".2em"}}>{t}</h2><div className="grid">{l.length?l.map(p=><ProductCard key={p.id} p={p}/>):<p>Nothing here yet.</p>}</div></section>;
 return <><section className="hero"><h1>BE THE WILDCARD</h1><p>Minimal streetwear and sharp formalwear, cut for casino floors and city nights.</p><div><a className="btn" href="#shop">SHOP NOW</a></div></section>
 {sec("shop","FEATURED",all.filter(p=>p.featured))}{sec("new","NEW ARRIVALS",all.filter(p=>p.is_new))}
 {sec("collections","COLLECTIONS — AVAILABLE",all.filter(p=>p.collection=="AVAILABLE"))}
 <section id="about" style={{padding:"5vw",maxWidth:700}}><h2>THE STORY</h2><p>VYLDAR is built for people who play their own hand. Minimal lines, street attitude, formal edge.</p></section></>}
