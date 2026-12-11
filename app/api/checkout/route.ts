
import { NextResponse } from "next/server";
import { admin } from "@/lib/supabase";
import crypto from "crypto";

export async function POST(req: Request) {
  try {
    const { customer: c, items } = await req.json();

    if (!items?.length || !c?.email) {
      return NextResponse.json(
        { error: "Invalid order" },
        { status: 400 }
      );
    }

    if (!process.env.PAYSTACK_SECRET_KEY) {
      console.error("PAYSTACK_SECRET_KEY is missing");
      return NextResponse.json(
        { error: "Payment configuration error" },
        { status: 500 }
      );
    }

    if (!process.env.NEXT_PUBLIC_SITE_URL) {
      console.error("NEXT_PUBLIC_SITE_URL is missing");
      return NextResponse.json(
        { error: "Site URL configuration error" },
        { status: 500 }
      );
    }

    const db = admin();

    const { data: prods, error: productError } = await db
      .from("products")
      .select("id,name,price,stock")
      .in("id", items.map((i: any) => i.id));

    if (productError) {
      console.error("PRODUCT FETCH ERROR:", productError);
      return NextResponse.json(
        { error: "Could not fetch products" },
        { status: 500 }
      );
    }

    let subtotal = 0;
    const lines = [];

    for (const i of items) {
      const p = prods?.find((x: any) => x.id == i.id);
      const q = Math.max(1, parseInt(i.qty) || 1);

      if (!p || p.stock < q) {
        return NextResponse.json(
          { error: `${p?.name || "An item"} is out of stock` },
          { status: 409 }
        );
      }

      subtotal += Number(p.price) * q;

      lines.push({
        id: p.id,
        name: p.name,
        price: p.price,
        qty: q,
        size: i.size,
        colour: i.colour
      });
    }

    const delivery = subtotal >= 100000 ? 0 : 3000;
    const total = subtotal + delivery;

    const reference =
      "VYL-" +
      crypto.randomBytes(5).toString("hex").toUpperCase();

    const { error: orderError } = await db
      .from("orders")
      .insert({
        reference,
        name: c.name,
        email: c.email,
        phone: c.phone,
        address: c.address,
        city: c.city,
        state: c.state,
        notes: c.notes,
        items: lines,
        subtotal,
        delivery,
        total
      });

    if (orderError) {
      console.error("ORDER INSERT ERROR:", orderError);
      return NextResponse.json(
        { error: "Could not create order" },
        { status: 500 }
      );
    }

    const r = await fetch(
      "https://api.paystack.co/transaction/initialize",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: c.email,
          amount: Math.round(total * 100),
          currency: "NGN",
          reference,
          callback_url:
            `${process.env.NEXT_PUBLIC_SITE_URL}/api/paystack/verify`
        })
      }
    );

    const d = await r.json();

    if (!r.ok || !d.status) {
      console.error("PAYSTACK ERROR:", d);

      return NextResponse.json(
        { error: "Payment could not start" },
        { status: 502 }
      );
    }

    return NextResponse.json({
      url: d.data.authorization_url
    });

  } catch (error) {
    console.error("CHECKOUT API ERROR:", error);

    return NextResponse.json(
      { error: "Checkout failed. Check server logs." },
      { status: 500 }
    );
  }
}
