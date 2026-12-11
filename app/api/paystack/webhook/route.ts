import { NextResponse } from "next/server";import crypto from "crypto";import { markPaid } from "@/lib/orders";
export async function POST(req:Request){const raw=await req.text();const sig=req.headers.get("x-paystack-signature")||"";
 const good=crypto.createHmac("sha512",process.env.PAYSTACK_SECRET_KEY!).update(raw).digest("hex");
 if(sig.length!==good.length||!crypto.timingSafeEqual(Buffer.from(sig),Buffer.from(good)))return new NextResponse("Bad signature",{status:401});
 const ev=JSON.parse(raw);
 if(ev.event==="charge.success")await markPaid(ev.data.reference,ev.data.amount,ev.data.currency);
 return NextResponse.json({ok:true})} // always 200 once the signature is valid
