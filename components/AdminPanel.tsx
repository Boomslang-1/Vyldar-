"use client";
import { useState } from "react";import { useRouter } from "next/navigation";
const empty={id:"",name:"",description:"",price:"",stock:"0",sizes:"",colours:"",collection:"AVAILABLE",featured:false,is_new:false,images:[] as string[]};
export default function AdminPanel({products,orders}:{products:any[];orders:any[]}){
 const r=useRouter();const [f,setF]=useState<any>(empty);const [msg,setMsg]=useState("");const [busy,setBusy]=useState(false);
 const csv=(s:string)=>s.split(",").map(x=>x.trim()).filter(Boolean);
 const set=(k:string,v:any)=>setF({...f,[k]:v});
 async function call(url:string,init:RequestInit){setBusy(true);setMsg("");const res=await fetch(url,init);const d=await res.json();setBusy(false);if(!res.ok){setMsg(d.error||"Failed");return null}return d}
 async function save(e:React.FormEvent){e.preventDefault();
  const d=await call("/api/admin/products",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...f,sizes:csv(f.sizes),colours:csv(f.colours)})});
  if(d){setMsg("Saved ✓");setF(empty);r.refresh()}}
 async function up(e:React.ChangeEvent<HTMLInputElement>){const fl=e.target.files?.[0];if(!fl)return;const fd=new FormData();fd.append("file",fl);
  const d=await call("/api/admin/upload",{method:"POST",body:fd});if(d)set("images",[...f.images,d.url])}
 async function del(id:string){if(!confirm("Delete this product?"))return;if(await call("/api/admin/products?id="+id,{method:"DELETE"}))r.refresh()}
 async function ship(id:string,s:string){if(await call("/api/admin/orders",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({id,fulfilment_status:s})}))r.refresh()}
 async function out(){await fetch("/api/admin/logout",{method:"POST"});window.location.href="/admin/login"}
 return <div style={{padding:"3vw",maxWidth:1100,margin:"auto"}}>
 <button onClick={out} style={{float:"right"}}>Sign out</button><h2>ADMIN</h2>{msg&&<p>{msg}</p>}
 <h3>{f.id?"Edit product":"Add product"}</h3>
 <form onSubmit={save}><input placeholder="Name" value={f.name} onChange={e=>set("name",e.target.value)} required/>
 <textarea placeholder="Description" value={f.description} onChange={e=>set("description",e.target.value)}/>
 <input placeholder="Price (₦)" type="number" value={f.price} onChange={e=>set("price",e.target.value)} required/>
 <input placeholder="Stock" type="number" value={f.stock} onChange={e=>set("stock",e.target.value)}/>
 <input placeholder="Sizes, comma separated (S,M,L)" value={f.sizes} onChange={e=>set("sizes",e.target.value)}/>
 <input placeholder="Colours, comma separated" value={f.colours} onChange={e=>set("colours",e.target.value)}/>
 <select value={f.collection} onChange={e=>set("collection",e.target.value)}><option>AVAILABLE</option><option>NEW COLLECTION BOOKING</option></select>
 <label><input type="checkbox" style={{width:"auto"}} checked={f.featured} onChange={e=>set("featured",e.target.checked)}/> Featured</label>{" "}
 <label><input type="checkbox" style={{width:"auto"}} checked={f.is_new} onChange={e=>set("is_new",e.target.checked)}/> New arrival</label>
 <div>{f.images.map((u:string)=><span key={u}><img src={u} width={60}/><button type="button" onClick={()=>set("images",f.images.filter((x:string)=>x!==u))}>✕</button></span>)}</div>
 <input type="file" accept="image/*" onChange={up}/><button className="btn" disabled={busy}>{busy?"WORKING…":"SAVE PRODUCT"}</button>
 {f.id&&<button type="button" onClick={()=>setF(empty)}>Cancel edit</button>}</form>
 <h3>Products</h3>{products.map(p=><div key={p.id} style={{display:"flex",gap:12,margin:"8px 0",alignItems:"center"}}>
 <span style={{flex:1}}>{p.name} · ₦{p.price.toLocaleString()} · stock {p.stock}{p.featured?" ★":""}{p.is_new?" NEW":""}</span>
 <button onClick={()=>setF({...p,price:String(p.price),stock:String(p.stock),sizes:p.sizes.join(", "),colours:p.colours.join(", ")})}>Edit</button><button onClick={()=>del(p.id)}>Delete</button></div>)}
 <h3>Orders</h3>{orders.map(o=><div key={o.id} style={{borderTop:"1px solid #333",padding:"10px 0"}}>
 <b>{o.reference}</b> · {o.name} · {o.phone} · ₦{o.total.toLocaleString()} · <b style={{color:o.payment_status==="paid"?"#4c4":"#e84"}}>{o.payment_status}</b>
 <div style={{fontSize:13,opacity:.75}}>{o.address}, {o.city}, {o.state} — {o.items.map((i:any)=>`${i.qty}× ${i.name} ${i.size}/${i.colour}`).join("; ")}</div>
 <select value={o.fulfilment_status} onChange={e=>ship(o.id,e.target.value)} style={{width:"auto"}}>{["pending","processing","shipped","delivered","cancelled"].map(s=><option key={s}>{s}</option>)}</select></div>)}</div>}
