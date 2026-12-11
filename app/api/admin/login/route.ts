import { NextResponse } from "next/server";import { makeToken, safeEq } from "@/lib/auth";import { admin } from "@/lib/supabase";
const WINDOW_MIN=15,PER_IP=5,GLOBAL=30;
export async function POST(req:Request){
 const ip=(req.headers.get("x-forwarded-for")||"unknown").split(",")[0].trim();const db=admin();
 const since=new Date(Date.now()-WINDOW_MIN*60e3).toISOString();
 const [a,g]=await Promise.all([db.from("login_attempts").select("id",{count:"exact",head:true}).eq("ip",ip).gte("created_at",since),
  db.from("login_attempts").select("id",{count:"exact",head:true}).gte("created_at",since)]);
 if((a.count||0)>=PER_IP||(g.count||0)>=GLOBAL)return NextResponse.json({error:`Too many attempts. Try again in ${WINDOW_MIN} minutes.`},{status:429});
 const {email="",password=""}=await req.json();
 await new Promise(r=>setTimeout(r,500));
 if(!(safeEq(email,process.env.ADMIN_EMAIL||"\0")&&safeEq(password,process.env.ADMIN_PASSWORD||"\0"))){
  await db.from("login_attempts").insert({ip});return NextResponse.json({error:"Invalid credentials"},{status:401})}
 await db.from("login_attempts").delete().eq("ip",ip);
 const res=NextResponse.json({ok:true});res.cookies.set("adm",makeToken(),{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"strict",path:"/",maxAge:43200});return res}
