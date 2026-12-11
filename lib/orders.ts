import { admin } from "./supabase";import { sendOrderEmail } from "./email";
// Idempotent: whichever of verify-redirect or webhook arrives first marks paid and reduces stock; the other does nothing.
export async function markPaid(reference:string,paidKobo:number,currency:string){
 const db=admin();const {data:o}=await db.from("orders").select("*").eq("reference",reference).single();
 if(!o)return null;if(o.payment_status==="paid")return o;
 if(paidKobo!==o.total*100||currency!=="NGN")return null; // amount mismatch: never mark paid
 const {data:won}=await db.from("orders").update({payment_status:"paid"}).eq("reference",reference).neq("payment_status","paid").select();
 if(won?.length){for(const i of o.items)await db.rpc("decrement_stock",{pid:i.id,q:i.qty});
  await sendOrderEmail(o);
 }
 return o}
