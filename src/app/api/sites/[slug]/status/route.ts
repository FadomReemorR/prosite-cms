import { NextResponse } from "next/server";
import { sbFetch } from "@/lib/supabase-admin";

export async function PATCH(req: Request, context: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await context.params;
    const body = await req.json();
    const patch: Record<string, any> = {};
    if (body.payment_status) {
      patch.payment_status = body.payment_status;
      if (body.payment_status === "paid") patch.paid_at = new Date().toISOString();
    }
    if (body.status) {
      patch.status = body.status;
      if (body.status === "suspended") patch.suspend_reason = body.suspend_reason || "Ödeme / yenileme bekleniyor";
    }
    const rows = await sbFetch(`sites?slug=eq.${encodeURIComponent(slug)}`, {
      method: "PATCH",
      body: JSON.stringify(patch),
    });
    return NextResponse.json({ site: rows[0] });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
