"use client";
import { useState } from "react";
export default function Login(){const [err,setErr]=useState("");
 async function go(e:React.FormEvent<HTMLFormElement>){e.preventDefault();const f=Object.fromEntries(new FormData(e.currentTarget));
  const r=await fetch("/api/admin/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(f)});
  const d=await r.json().catch(()=>({}));if(r.ok)window.location.href="/admin";else setErr(d.error||"Invalid credentials")}
 return <form className="wrap" onSubmit={go}><h2>VYLDAR ADMIN</h2><input name="email" type="email" placeholder="Email" required/><input name="password" type="password" placeholder="Password" required/>{err&&<p style={{color:"#f66"}}>{err}</p>}<button className="btn">SIGN IN</button></form>}
