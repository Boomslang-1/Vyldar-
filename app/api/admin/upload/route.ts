import { NextResponse } from "next/server";import { admin } from "@/lib/supabase";import { isAdmin } from "@/lib/auth";
export async function POST(req:Request){if(!await isAdmin())return NextResponse.json({error:"Unauthorized"},{status:401});
 const f=(await req.formData()).get("file") as File|null;if(!f||!f.type.startsWith("image/")||f.size>5e6)return NextResponse.json({error:"Image under 5MB required"},{status:400});
 const path=`${Date.now()}-${f.name.replace(/[^\w.-]/g,"_")}`;const db=admin();
 const {error}=await db.storage.from("products").upload(path,Buffer.from(await f.arrayBuffer()),{contentType:f.type});
 if(error)return NextResponse.json({error:error.message},{status:500});return NextResponse.json({url:db.storage.from("products").getPublicUrl(path).data.publicUrl})}
