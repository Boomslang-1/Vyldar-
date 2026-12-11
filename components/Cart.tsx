"use client";
import { createContext, useContext, useEffect, useState } from "react";
export type Item={id:string;name:string;price:number;size:string;colour:string;qty:number};
const C=createContext<any>(null);export const useCart=()=>useContext(C);
export function CartProvider({children}:{children:React.ReactNode}){
 const [items,set]=useState<Item[]>([]);const [open,setOpen]=useState(false);
 useEffect(()=>{try{set(JSON.parse(localStorage.getItem("cart")||"[]"))}catch{}},[]);
 useEffect(()=>{localStorage.setItem("cart",JSON.stringify(items))},[items]);
 const key=(i:Item)=>i.id+i.size+i.colour;
 const add=(i:Item)=>{set(p=>p.some(x=>key(x)==key(i))?p.map(x=>key(x)==key(i)?{...x,qty:x.qty+i.qty}:x):[...p,i]);setOpen(true)};
 const remove=(i:Item)=>set(p=>p.filter(x=>key(x)!=key(i)));
 const setQty=(i:Item,q:number)=>q<1?remove(i):set(p=>p.map(x=>key(x)==key(i)?{...x,qty:q}:x));
 const clear=()=>set([]);const subtotal=items.reduce((s,i)=>s+i.price*i.qty,0);
 return <C.Provider value={{items,add,remove,setQty,clear,subtotal,open,setOpen}}>{children}</C.Provider>}
export function CartButton(){const {items,setOpen}=useCart();return <a href="#" onClick={e=>{e.preventDefault();setOpen(true)}}>Cart ({items.reduce((s:number,i:Item)=>s+i.qty,0)})</a>}
export const fee=(sub:number)=>sub===0?0:sub>=100000?0:3000;
export function Drawer(){const {items,setQty,remove,subtotal,open,setOpen}=useCart();if(!open)return null;
 return <div style={{position:"fixed",right:0,top:0,bottom:0,width:"min(420px,100%)",background:"#111",padding:24,zIndex:20,overflow:"auto"}}>
 <button onClick={()=>setOpen(false)} style={{float:"right"}}>✕</button><h3>YOUR CART</h3>
 {items.length==0&&<p>Your cart is empty.</p>}
 {items.map((i:Item)=><div key={i.id+i.size+i.colour} style={{margin:"16px 0"}}>{i.name} — {i.size}/{i.colour}<br/>₦{(i.price*i.qty).toLocaleString()}
 <div><button onClick={()=>setQty(i,i.qty-1)}>−</button> {i.qty} <button onClick={()=>setQty(i,i.qty+1)}>+</button> <button onClick={()=>remove(i)}>Remove</button></div></div>)}
 <p>Subtotal ₦{subtotal.toLocaleString()}<br/>Delivery ₦{fee(subtotal).toLocaleString()}<br/><b>Total ₦{(subtotal+fee(subtotal)).toLocaleString()}</b></p>
 {items.length>0&&<a className="btn" href="/checkout">CHECKOUT</a>}</div>}
