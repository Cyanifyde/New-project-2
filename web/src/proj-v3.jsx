// V3 — Patch-stack-first · graph as hero
const ProjV3 = () => (
  <div className="cairn-app" style={{ width: 1280, height: 1100, background: "var(--bg)", fontFamily: "var(--font-body)", display: "flex", flexDirection: "column" }}>
    <ProjectHeader tab="overview" custody/>
    <main style={{ flex: 1, padding: "20px 28px", overflow: "hidden", display: "grid",
      gridTemplateColumns: "1.6fr 1fr 1fr",
      gap: 14 }}>
      {/* Hero patch-stack */}
      <section style={{
        gridRow: "span 2",
        background: "var(--paper)", border: "1px solid var(--line)", borderRadius: 12, padding: "14px 18px",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{ position: "absolute", inset: "0 0 auto 0", height: 2, background: "var(--terra)" }}/>
        <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 12 }}>
          <h3 className="display" style={{ fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", margin: 0 }}>Patch stacks</h3>
          <span className="mono" style={{ fontSize: 10, color: "var(--mute)" }}>· 14 open · 3 ready · 8 in review · 3 draft</span>
          <div style={{ flex: 1 }}/>
          <ActionBtn><I name="filter" size={10}/> all</ActionBtn>
          <ActionBtn primary><I name="plus" size={10}/> New patch</ActionBtn>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22 }}>
          <PatchGraph/>
          <PatchGraph/>
        </div>
      </section>

      <IdentityModule/>
      <HealthModule/>
      <VelocityModule/>
      <CustodyModule/>
      <ReleasesModule/>
      <ReceiptsModule/>
    </main>
  </div>
);
window.ProjV3 = ProjV3;
