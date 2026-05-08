// V2 — Atlas · maintainer (steward) view
const ProjV2 = () => (
  <div className="cairn-app" style={{ width: 1280, height: 1100, background: "var(--bg)", fontFamily: "var(--font-body)", display: "flex", flexDirection: "column" }}>
    <ProjectHeader tab="overview" custody/>
    {/* Maintainer banner */}
    <div style={{ padding: "8px 28px", background: "var(--ink)", color: "var(--bg)", fontSize: 12,
      display: "flex", alignItems: "center", gap: 12 }}>
      <I name="shield" size={12}/>
      <span><b>Steward view</b> · only co-stewards see this overlay · @mira signed in</span>
      <div style={{ flex: 1 }}/>
      <ActionBtn style={{ background: "transparent", color: "var(--bg)", borderColor: "color-mix(in oklab, var(--bg) 30%, transparent)" }}>Switch to public view</ActionBtn>
    </div>
    <main style={{ flex: 1, padding: "20px 28px", overflow: "hidden", display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: 14 }}>
      <IdentityModule/>
      <CustodyModule/>
      <HealthModule/>
      <VelocityModule/>
      <PatchStackModule size="lg"/>
      <TasksModule/>
      <GovernanceModule/>
      <StewardsModule/>
      <RoomsModule/>
      <ReleasesModule/>
      <ReceiptsModule/>
    </main>
  </div>
);
window.ProjV2 = ProjV2;
