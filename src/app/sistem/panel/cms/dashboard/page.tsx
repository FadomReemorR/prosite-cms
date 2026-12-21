import Link from "next/link";

export default function DashboardPage() {
  return (
    <main style={{ padding: 24, fontFamily: "system-ui, sans-serif", background: "#09090b", color: "#fff", minHeight: "100vh" }}>
      <h1 style={{ fontSize: 24, marginBottom: 12 }}>CMS Kontrol Paneli</h1>
      <p style={{ color: "#a1a1aa" }}>Yönetici: Yusuf Sedat Cengiz • 05336320720</p>
      <div style={{ marginTop: 16, display: "flex", gap: 12, flexWrap: "wrap" }}>
        <Link href="/sistem/panel/cms/dashboard/create-site-queued?siteName=DiamondTRES" style={{ color: "#a78bfa" }}>
          DiamondTRES Kuyruk Ekranı
        </Link>
        <Link href="/s/diamondtres" style={{ color: "#34d399" }}>
          Örnek Canlı Site (/s/diamondtres)
        </Link>
      </div>
    </main>
  );
}
