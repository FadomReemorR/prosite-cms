export default async function CreateSiteQueuedPage({
  searchParams,
}: {
  searchParams: Promise<{ siteName?: string }>;
}) {
  const { siteName } = await searchParams;
  const cleanName = (siteName || "DiamondTRES").trim();
  const slug = cleanName.toLowerCase().replace(/[^a-z0-9-]/g, "-") || "site";
  const orderCode = `DTR-${slug.slice(0, 4).toUpperCase()}-001`;

  return (
    <main style={{ padding: 24, fontFamily: "system-ui, sans-serif", background: "#09090b", color: "#fff", minHeight: "100vh" }}>
      <h1 style={{ fontSize: 24, marginBottom: 12 }}>Kuyruğa Alındı: {cleanName}</h1>
      <p>Durum: <strong>queued</strong> (Ödeme bekleniyor)</p>
      <p>Sipariş / Açıklama Kodu: <strong>{orderCode}</strong></p>
      <hr style={{ margin: "16px 0", borderColor: "#27272a" }} />
      <p>Alıcı: <strong>Yusuf Sedat Cengiz</strong></p>
      <p>IBAN: <strong>TR67 0006 2001 1720 0006 8989 88</strong></p>
      <p>İletişim: <strong>05336320720</strong> | <strong>yusufcengz7@gmail.com</strong></p>
      <p style={{ marginTop: 12, color: "#a1a1aa" }}>
        Havale/EFT açıklamasına mutlaka <strong>{orderCode}</strong> yazın. Onay sonrası site <strong>/s/{slug}</strong> adresinde açılır.
      </p>
    </main>
  );
}
