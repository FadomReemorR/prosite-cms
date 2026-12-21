import { sbFetch } from "@/lib/supabase-admin";

export default async function PublicSitePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let site: any = null;
  try {
    const rows = await sbFetch(`sites?slug=eq.${encodeURIComponent(slug)}&limit=1`);
    site = rows[0] || null;
  } catch {}

  if (site?.status === "suspended") {
    return (
      <main style={{ padding: 24, fontFamily: "system-ui, sans-serif", background: "#09090b", color: "#fff", minHeight: "100vh" }}>
        <h1>Site Askıya Alındı</h1>
        <p>{site.suspend_reason || "Yenileme / ödeme bekleniyor."}</p>
        <p>İletişim: 05336320720 • yusufcengz7@gmail.com</p>
      </main>
    );
  }

  return (
    <main style={{ padding: 24, fontFamily: "system-ui, sans-serif", background: "#09090b", color: "#fff", minHeight: "100vh" }}>
      <h1>{site?.config_json?.brand || slug.toUpperCase()}</h1>
      <p style={{ color: "#a1a1aa" }}>Durum: {site?.status || "taslak"}</p>
    </main>
  );
}
