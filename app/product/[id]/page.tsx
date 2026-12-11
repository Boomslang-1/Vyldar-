import { notFound } from "next/navigation";import { pub } from "@/lib/supabase";import ProductView from "@/components/ProductView";
export const revalidate=30;
export default async function Page({params}:{params:Promise<{id:string}>}){const {id}=await params;
 const {data:p}=await pub().from("products").select("*").eq("id",id).single();if(!p)notFound();return <ProductView p={p}/>}
