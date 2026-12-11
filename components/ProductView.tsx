"use client";
import { useState } from "react";import { useRouter } from "next/navigation";import { useCart } from "./Cart";
export default function ProductView({p}:{p:any}){const {add,setOpen}=useCart();const r=useRouter();
 const [img,setImg]=useState(0);const [size,setSize]=useState("");const [colour,setColour]=useState("");const [qty,setQty]=useState(1);const [err,setErr]=useState("");
 const item=()=>{if((p.sizes?.length&&!size)||(p.colours?.length&&!colour)){setErr("Please select a size and colour");return null}setErr("");return {id:p.id,name:p.name,price:p.price,size,colour,qty}};
 const sold=p.stock<1;
 return <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))",gap:"4vw",padding:"4vw"}}>
 <div>{p.images?.[img]?<img src={p.images[img]} alt={p.name} style={{width:"100%",aspectRatio:"3/4",objectFit:"cover"}}/>:<div className="ph"/>}
 <div style={{display:"flex",gap:8,marginTop:8}}>{p.images?.map((u:string,i:number)=><img key={u} src={u} alt="" onClick={()=>setImg(i)} style={{width:70,height:90,objectFit:"cover",cursor:"pointer",opacity:i==img?1:.5}}/>)}</div></div>
 <div><h1 style={{letterSpacing:".1em"}}>{p.name}</h1><h2>₦{p.price.toLocaleString()}</h2><p style={{opacity:.8}}>{p.description}</p>
 {p.sizes?.length>0&&<><b>Size</b><div style={{display:"flex",gap:8,margin:"8px 0 16px"}}>{p.sizes.map((s:string)=><button key={s} onClick={()=>setSize(s)} style={{padding:"10px 16px",background:size==s?"var(--g)":"#151515",color:"#fff",border:"1px solid #333",cursor:"pointer"}}>{s}</button>)}</div></>}
 {p.colours?.length>0&&<><b>Colour</b><div style={{display:"flex",gap:8,margin:"8px 0 16px"}}>{p.colours.map((s:string)=><button key={s} onClick={()=>setColour(s)} style={{padding:"10px 16px",background:colour==s?"var(--g)":"#151515",color:"#fff",border:"1px solid #333",cursor:"pointer"}}>{s}</button>)}</div></>}
 <b>Quantity</b><div style={{margin:"8px 0 16px"}}><button onClick={()=>setQty(Math.max(1,qty-1))}>−</button> {qty} <button onClick={()=>setQty(Math.min(p.stock,qty+1))}>+</button></div>
 {err&&<p style={{color:"#f66"}}>{err}</p>}{sold&&<p style={{color:"#e84"}}>Sold out</p>}
 <button className="btn" disabled={sold} onClick={()=>{const i=item();if(i)add(i)}}>ADD TO CART</button>{" "}
 <button className="btn" disabled={sold} style={{background:"var(--g)",color:"#fff"}} onClick={()=>{const i=item();if(i){add(i);r.push("/checkout");setOpen(false)}}}>BUY NOW</button></div></div>}
