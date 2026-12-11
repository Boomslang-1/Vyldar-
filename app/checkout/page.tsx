"use client";
import { useState } from "react";import { useCart, fee } from "@/components/Cart";
export default function Checkout(){const {items,subtotal}=useCart();const [err,setErr]=useState("");const [busy,setBusy]=useState(false);
 async function submit(e:React.FormEvent<HTMLFormElement>){e.preventDefault();setBusy(true);setErr("");
  const customer=Object.fromEntries(new FormData(e.currentTarget));
  const r=await fetch("/api/checkout",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({customer,items})});const d=await r.json();
  if(!r.ok){setErr(d.error||"Something went wrong");setBusy(false);return}window.location.href=d.url}
 return <div className="wrap"><h2>CHECKOUT</h2>
 {items.map((i:any)=><div key={i.id+i.size+i.colour}>{i.qty}× {i.name} ({i.size}/{i.colour}) — ₦{(i.price*i.qty).toLocaleString()}</div>)}
 <p>Subtotal ₦{subtotal.toLocaleString()} · Delivery ₦{fee(subtotal).toLocaleString()} · <b>Total ₦{(subtotal+fee(subtotal)).toLocaleString()}</b></p>
 <form onSubmit={submit}>{["name:Full name","email:Email","phone:Phone","address:Delivery address","city:City","state:State"].map(f=>{const[k,l]=f.split(":");return <input key={k} name={k} placeholder={l} required type={k=="email"?"email":"text"}/>})}
 <textarea name="notes" placeholder="Delivery instructions"/>{err&&<p style={{color:"#f66"}}>{err}</p>}
 <button className="btn" disabled={busy||!items.length}>{busy?"REDIRECTING TO PAYSTACK…":"PAY WITH PAYSTACK"}</button></form></div>}
