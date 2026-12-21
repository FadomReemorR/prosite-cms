import { NextResponse } from "next/server";
import { sbFetch } from "@/lib/supabase-admin";

export async function GET() {
  try {
    const data = await sbFetch("sites?select=*&order=created_at.desc");
    return NextResponse.json({ sites: data });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const { siteName } = await req.json();
    const clean = String(siteName || "DiamondTRES").trim();
    const slug = clean.toLowerCase().replace(/[^a-z0-9-]/g, "-") || "site";
    const orderCode = `DTR-${slug.slice(0, 4).toUpperCase()}-${Date.now().toString().slice(-4)}`;
    const rows = await sbFetch("sites", {
      method: "POST",
      body: JSON.stringify({
        slug,
        order_code: orderCode,
        status: "queued",
        payment_status: "pending_transfer",
        config_json: { brand: clean, primaryColor: "#7c3aed" },
      }),
    });
    return NextResponse.json({ site: rows[0] });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
