// V6 — Compact / dense atlas (tight grid, smaller modules)
const ProjV6 = () => (
  <div className="cairn-app" style={{ width: 1280, height: 1100, background: "var(--bg)", fontFamily: "var(--font-body)", display: "flex", flexDirection: "column" }}>
    <ProjectHeader tab="overview" custody/>
    <main style={{ flex: 1, padding: "16px 24px", overflow: "hidden", display: "grid",
      gridTemplateColumns: "repeat(6, 1fr)",
      gap: 10 }}>
      <div style={{ gridColumn: "span 6", padding: "10px 14px", border: "1px solid var(--line)", borderRadius: 10, background: "var(--paper)",
        display: "grid", gridTemplateColumns: "auto 1fr repeat(6, auto)", gap: 18, alignItems: "center" }}>
        <Identicon seed="shoreline-drift" size={40}/>
        <div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
            <span className="mono" style={{ fontSize: 12, color: "var(--mute)" }}>shoreline /</span>
            <h1 className="display" style={{ fontSize: 18, fontWeight: 600, letterSpacing: "-0.015em", margin: 0 }}>drift</h1>
            <span className="chip ghost mono">v0.18.2</span>
          </div>
          <span style={{ fontSize: 11, color: "var(--mute)" }}>Offline-first DB with passkey-bound migrations.</span>
        </div>
        <DenseStat l="CI" v="passing" c="var(--sage-2)"/>
        <DenseStat l="t-2-merge" v="6h 42m"/>
        <DenseStat l="t-2-review" v="2h 14m"/>
        <DenseStat l="open patches" v="14"/>
        <DenseStat l="open tasks" v="28" c="var(--gold)"/>
        <DenseStat l="custody" v="2/3" c="var(--sage-2)"/>
      </div>

      <div style={{ gridColumn: "span 3" }}><PatchStackModule size="lg"/></div>
      <div style={{ gridColumn: "span 3" }}><TasksModule/></div>

      <div style={{ gridColumn: "span 2" }}><HealthModule/></div>
      <div style={{ gridColumn: "span 2" }}><VelocityModule/></div>
      <div style={{ gridColumn: "span 2" }}><CustodyModule/></div>

      <div style={{ gridColumn: "span 2" }}><RoomsModule/></div>
      <div style={{ gridColumn: "span 2" }}><ReleasesModule/></div>
      <div style={{ gridColumn: "span 2" }}><GovernanceModule/></div>

      <div style={{ gridColumn: "span 2" }}><StewardsModule/></div>
      <div style={{ gridColumn: "span 2" }}><PackagesModule/></div>
      <div style={{ gridColumn: "span 2" }}><DocsModule/></div>

      <div style={{ gridColumn: "span 6" }}><ReceiptsModule/></div>
    </main>
  </div>
);
const DenseStat = ({ l, v, c }) => (
  <div style={{ textAlign: "left" }}>
    <div className="mono" style={{ fontSize: 9, color: "var(--mute)", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 600 }}>{l}</div>
    <div className="display tnum" style={{ fontSize: 14, fontWeight: 600, letterSpacing: "-0.01em", color: c || "var(--ink)" }}>{v}</div>
  </div>
);
window.ProjV6 = ProjV6;
