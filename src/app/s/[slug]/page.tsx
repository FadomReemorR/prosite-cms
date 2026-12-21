export default async function PublicSitePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <main style={{ padding: 24, fontFamily: "system-ui, sans-serif", background: "#09090b", color: "#fff", minHeight: "100vh" }}>
      <h1 style={{ fontSize: 28 }}>{slug.toUpperCase()}</h1>
      <p style={{ color: "#a1a1aa" }}>Site taslağı aktif. Askıya alındığında bu ekranda bakım/yenileme uyarısı gösterilir.</p>
    </main>
  );
}
