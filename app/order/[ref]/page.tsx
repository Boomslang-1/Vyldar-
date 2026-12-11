import { admin } from "@/lib/supabase";
export default async function Order({params}:{params:Promise<{ref:string}>}){const {ref}=await params;
 const {data:o}=await admin().from("orders").select("reference,payment_status,total,items").eq("reference",ref).single();
 if(!o)return <div className="wrap">Order not found.</div>;const paid=o.payment_status==="paid";
 return <div className="wrap"><h2>{paid?"ORDER CONFIRMED":"PAYMENT NOT COMPLETED"}</h2><p>Reference: <b>{o.reference}</b></p>
 {o.items.map((i:any,n:number)=><div key={n}>{i.qty}× {i.name} ({i.size}/{i.colour})</div>)}<p>Total ₦{o.total.toLocaleString()}</p>
 {!paid&&<a className="btn" href="/checkout">TRY AGAIN</a>}</div>}
