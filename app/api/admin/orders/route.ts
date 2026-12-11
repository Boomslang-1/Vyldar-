import { NextResponse } from "next/server";import { admin } from "@/lib/supabase";import { isAdmin } from "@/lib/auth";
export async function PATCH(req:Request){if(!await isAdmin())return NextResponse.json({error:"Unauthorized"},{status:401});
 const {id,fulfilment_status}=await req.json();if(!["pending","processing","shipped","delivered","cancelled"].includes(fulfilment_status))return NextResponse.json({error:"Bad status"},{status:400});
 const {error}=await admin().from("orders").update({fulfilment_status}).eq("id",id);return error?NextResponse.json({error:error.message},{status:500}):NextResponse.json({ok:true})}
