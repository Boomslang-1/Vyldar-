import { NextResponse } from "next/server";import { admin } from "@/lib/supabase";import { isAdmin } from "@/lib/auth";
export async function POST(req:Request){if(!await isAdmin())return NextResponse.json({error:"Unauthorized"},{status:401});
 const b=await req.json();const price=Math.round(Number(b.price)),stock=Math.max(0,parseInt(b.stock)||0);
 if(!b.name||!(price>0))return NextResponse.json({error:"Name and a valid price are required"},{status:400});
 const row={name:String(b.name),description:b.description||"",price,stock,images:b.images||[],sizes:b.sizes||[],colours:b.colours||[],collection:b.collection||"AVAILABLE",featured:!!b.featured,is_new:!!b.is_new};
 const db=admin();const {error}=b.id?await db.from("products").update(row).eq("id",b.id):await db.from("products").insert(row);
 return error?NextResponse.json({error:error.message},{status:500}):NextResponse.json({ok:true})}
export async function DELETE(req:Request){if(!await isAdmin())return NextResponse.json({error:"Unauthorized"},{status:401});
 const id=new URL(req.url).searchParams.get("id");const {error}=await admin().from("products").delete().eq("id",id!);
 return error?NextResponse.json({error:error.message},{status:500}):NextResponse.json({ok:true})}
