"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function DashboardPage() {
  const [sites, setSites] = useState<any[]>([]);
  const [msg, setMsg] = useState("Yükleniyor...");

  async function load() {
    try {
      const r = await fetch("/api/sites", { cache: "no-store" });
      const d = await r.json();
      if (!r.ok) return setMsg(d.error || "Hata");
      setSites(d.sites || []);
      setMsg("");
    } catch {
      setMsg("Bağlantı hatası");
    }
  }

  async function updateSite(slug: string, payload: any) {
    const r = await fetch(`/api/sites/${encodeURIComponent(slug)}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (r.ok) load();
  }

  useEffect(() => { load(); }, []);

  return (
    <main style={{ padding: 20, fontFamily: "system-ui, sans-serif", background: "#09090b", color: "#fff", minHeight: "100vh" }}>
      <h1>CMS Panel</h1>
      <p style={{ color: "#a1a1aa" }}>Yönetici: Yusuf Sedat Cengiz • 05336320720</p>
      <Link href="/sistem/panel/cms/dashboard/create-site-queued?siteName=DiamondTRES" style={{ color: "#a78bfa" }}>
        + Yeni Site Kuyruğa Al
      </Link>
      {msg && <p style={{ marginTop: 12, color: "#fbbf24" }}>{msg}</p>}
      <div style={{ marginTop: 16, display: "grid", gap: 12 }}>
        {sites.map((s) => (
          <div key={s.id} style={{ border: "1px solid #27272a", padding: 14, borderRadius: 10 }}>
            <strong>{s.slug}</strong> — Kod: <code>{s.order_code}</code>
            <div>Durum: <b>{s.status}</b> | Ödeme: <b>{s.payment_status}</b></div>
            <div style={{ marginTop: 10, display: "flex", gap: 8, flexWrap: "wrap" }}>
              <button onClick={() => updateSite(s.slug, { payment_status: "paid", status: "active" })}>Ödendi & Aktif Et</button>
              <button onClick={() => updateSite(s.slug, { status: "suspended" })}>Askıya Al</button>
              <Link href={`/s/${s.slug}`} style={{ color: "#34d399" }}>Siteyi Aç</Link>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
