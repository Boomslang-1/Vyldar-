import { redirect } from "next/navigation";import { isAdmin } from "@/lib/auth";import { admin } from "@/lib/supabase";import AdminPanel from "@/components/AdminPanel";
export const dynamic="force-dynamic";
export default async function Admin(){if(!await isAdmin())redirect("/admin/login");const db=admin();
 const {data:products}=await db.from("products").select("*").order("created_at",{ascending:false});
 const {data:orders}=await db.from("orders").select("*").order("created_at",{ascending:false}).limit(100);
 return <AdminPanel products={products||[]} orders={orders||[]}/>}
