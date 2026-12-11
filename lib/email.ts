const esc=(s:any)=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]!));
export async function sendOrderEmail(o:any){
 if(!process.env.RESEND_API_KEY)return; // email is optional until configured
 const rows=o.items.map((i:any)=>`<tr><td>${esc(i.qty)}× ${esc(i.name)} (${esc(i.size)}/${esc(i.colour)})</td><td align="right">₦${(i.price*i.qty).toLocaleString()}</td></tr>`).join("");
 const html=`<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto"><h1 style="letter-spacing:.3em;color:#0A5C36">VYLDAR</h1>
 <p>Hi ${esc(o.name)}, your payment was received. Thank you!</p><p><b>Order reference:</b> ${esc(o.reference)}</p>
 <table width="100%">${rows}<tr><td>Delivery</td><td align="right">₦${o.delivery.toLocaleString()}</td></tr><tr><td><b>Total</b></td><td align="right"><b>₦${o.total.toLocaleString()}</b></td></tr></table>
 <p><b>Delivering to:</b> ${esc(o.address)}, ${esc(o.city)}, ${esc(o.state)}</p><p>BE THE WILDCARD.</p></div>`;
 try{const r=await fetch("https://api.resend.com/emails",{method:"POST",headers:{Authorization:`Bearer ${process.env.RESEND_API_KEY}`,"Content-Type":"application/json"},
  body:JSON.stringify({from:process.env.EMAIL_FROM,to:[o.email],bcc:process.env.ADMIN_EMAIL?[process.env.ADMIN_EMAIL]:undefined,subject:`Your VYLDAR order ${o.reference}`,html})});
  if(!r.ok)console.error("Email failed",r.status,await r.text())}catch(e){console.error("Email error",e)} // never block payment confirmation
}
