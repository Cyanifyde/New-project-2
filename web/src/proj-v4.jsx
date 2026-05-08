// V4 — Editorial atlas · spatial / cartographic vibes
const ProjV4 = () => (
  <div className="cairn-app" style={{ width: 1280, height: 1100, background: "var(--bg)", fontFamily: "var(--font-body)", display: "flex", flexDirection: "column" }}>
    <ProjectHeader tab="overview" custody/>
    <main style={{ flex: 1, padding: "20px 28px", overflow: "hidden", display: "grid",
      gridTemplateColumns: "1.4fr 1fr 1fr 1.1fr",
      gridTemplateRows: "auto auto auto",
      gap: 14 }}>
      {/* Big hero identity tile */}
      <section style={{ gridColumn: "span 2", gridRow: "span 1", padding: "20px 22px",
        background: "color-mix(in oklab, var(--terra) 6%, var(--paper))",
        border: "1px solid color-mix(in oklab, var(--terra) 25%, var(--line))",
        borderRadius: 14, position: "relative", overflow: "hidden" }}>
        <div aria-hidden style={{ position: "absolute", inset: 0,
          backgroundImage: "repeating-linear-gradient(135deg, color-mix(in oklab, var(--terra) 8%, transparent) 0 1px, transparent 1px 22px)",
          mixBlendMode: "multiply" }}/>
        <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 22 }}>
          <Identicon seed="shoreline-drift" size={108}/>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="mono" style={{ fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--mute)", marginBottom: 4 }}>shoreline · project</div>
            <h1 className="display" style={{ fontSize: 36, fontWeight: 600, letterSpacing: "-0.025em", margin: "0 0 6px", lineHeight: 1.05 }}>drift</h1>
            <p style={{ fontSize: 13.5, color: "var(--ink-2)", lineHeight: 1.55, margin: "0 0 10px", maxWidth: 460 }}>
              Offline-first database with passkey-bound migrations and signed receipts.
            </p>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              <span className="chip ghost mono">v0.18.2 · 3d</span>
              <span className="chip ghost mono">apache-2.0</span>
              <span className="chip ghost mono">2-of-3 quorum</span>
              <span className="chip ghost mono">38 contributors</span>
            </div>
          </div>
        </div>
      </section>
      <PulseModule/>
      <VelocityModule/>

      <PatchStackModule/>
      <TasksModule/>
      <RoomsModule/>
      <StewardsModule/>

      <ContributeModule/>
      <ReleasesModule/>
      <DocsModule/>
      <GovernanceModule/>
    </main>
  </div>
);
window.ProjV4 = ProjV4;
