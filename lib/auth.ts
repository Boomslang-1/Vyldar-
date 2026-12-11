import crypto from "crypto";import { cookies } from "next/headers";
const sign=(v:string)=>crypto.createHmac("sha256",process.env.ADMIN_SESSION_SECRET!).update(v).digest("hex");
export const makeToken=()=>{const e=String(Date.now()+12*3600e3);return e+"."+sign(e)};
export const safeEq=(a:string,b:string)=>crypto.timingSafeEqual(crypto.createHash("sha256").update(a).digest(),crypto.createHash("sha256").update(b).digest());
export async function isAdmin(){const t=(await cookies()).get("adm")?.value;if(!t||!process.env.ADMIN_SESSION_SECRET)return false;
 const [e,s]=t.split(".");if(!e||!s)return false;const g=sign(e);if(s.length!==g.length||!crypto.timingSafeEqual(Buffer.from(s),Buffer.from(g)))return false;return Number(e)>Date.now()}
