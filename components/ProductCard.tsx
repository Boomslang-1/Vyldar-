"use client";
import { useState } from "react";import { useCart } from "./Cart";
export default function ProductCard({p}:{p:any}){const {add}=useCart();
 const [size,setSize]=useState(p.sizes?.[0]||"");const [colour,setColour]=useState(p.colours?.[0]||"");const [quick,setQuick]=useState(false);
 return <div className="card"><a href={`/product/${p.id}`}>{p.images?.[0]?<img src={p.images[0]} alt={p.name}/>:<div className="ph"/>}</a>
 <a href={`/product/${p.id}`}><h3 style={{margin:"10px 0 2px"}}>{p.name}</h3></a><div>₦{p.price.toLocaleString()}</div>
 <div style={{opacity:.7,fontSize:13}}>Sizes: {p.sizes?.join(", ")}</div>
 <select value={size} onChange={e=>setSize(e.target.value)}>{p.sizes?.map((s:string)=><option key={s}>{s}</option>)}</select>
 <select value={colour} onChange={e=>setColour(e.target.value)}>{p.colours?.map((s:string)=><option key={s}>{s}</option>)}</select>
 <button className="btn" disabled={p.stock<1} onClick={()=>add({id:p.id,name:p.name,price:p.price,size,colour,qty:1})}>{p.stock<1?"SOLD OUT":"ADD TO CART"}</button>{" "}
 <button onClick={()=>setQuick(!quick)} style={{background:"none",color:"inherit",border:0,textDecoration:"underline",cursor:"pointer"}}>Quick view</button>
 {quick&&<p style={{opacity:.8}}>{p.description}</p>}</div>}
