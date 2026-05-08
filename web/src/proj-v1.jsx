// V1 — Atlas overview · public visitor
const ProjV1 = () => (
  <div className="cairn-app" style={{ width: 1280, height: 1100, background: "var(--bg)", fontFamily: "var(--font-body)", display: "flex", flexDirection: "column" }}>
    <ProjectHeader tab="overview" custody/>
    <main style={{ flex: 1, padding: "20px 28px", overflow: "hidden", display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gridAutoRows: "minmax(0, auto)",
      gap: 14 }}>
      <IdentityModule/>
      <CustodyModule/>
      <HealthModule/>
      <ReleasesModule/>
      <StewardsModule/>
      <RoomsModule/>
      <ContributeModule/>
      <DocsModule/>
      <PackagesModule/>
      <ReceiptsModule/>
    </main>
  </div>
);
window.ProjV1 = ProjV1;
