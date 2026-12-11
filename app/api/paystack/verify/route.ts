import { NextResponse } from "next/server";import { admin } from "@/lib/supabase";import { markPaid } from "@/lib/orders";
export async function GET(req:Request){const u=new URL(req.url);const ref=u.searchParams.get("reference")||u.searchParams.get("trxref");
 const site=process.env.NEXT_PUBLIC_SITE_URL!;if(!ref)return NextResponse.redirect(site);
 const r=await fetch(`https://api.paystack.co/transaction/verify/${ref}`,{headers:{Authorization:`Bearer ${process.env.PAYSTACK_SECRET_KEY}`}});const d=await r.json();
 if(d.status&&d.data.status==="success")await markPaid(ref,d.data.amount,d.data.currency);
 else if(d.status&&d.data.status==="failed")await admin().from("orders").update({payment_status:"failed"}).eq("reference",ref).eq("payment_status","unpaid");
 return NextResponse.redirect(`${site}/order/${ref}`)}
