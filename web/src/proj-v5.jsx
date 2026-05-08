// V5 — Returning contributor · "where you left off"
const ProjV5 = () => (
  <div className="cairn-app" style={{ width: 1280, height: 1100, background: "var(--bg)", fontFamily: "var(--font-body)", display: "flex", flexDirection: "column" }}>
    <ProjectHeader tab="overview" custody/>

    {/* Welcome-back hero */}
    <section style={{ padding: "16px 28px",
      background: "color-mix(in oklab, var(--sage) 6%, var(--bg))",
      borderBottom: "1px solid color-mix(in oklab, var(--sage) 22%, var(--line))",
      display: "flex", alignItems: "center", gap: 22 }}>
      <Avatar name="Amir Khoury" size={44}/>
      <div style={{ flex: 1, minWidth: 0 }}>
        <h2 className="display" style={{ fontSize: 18, fontWeight: 600, letterSpacing: "-0.015em", margin: "0 0 2px" }}>Welcome back, Amir.</h2>
        <p style={{ fontSize: 12.5, color: "var(--ink-2)", margin: 0 }}>
          Since you were last here · 3d ago · <b>2 reviews</b> waiting on you, <b>1 patch</b> got comments, and <b>v0.18.2</b> shipped with your fix.
        </p>
      </div>
      <ActionBtn primary>Resume #410 review <I name="arrow_right" size={11}/></ActionBtn>
    </section>

    <main style={{ flex: 1, padding: "20px 28px", overflow: "hidden", display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: 14 }}>
      {/* Your stuff */}
      <Tile title="Your patches" sub="2 open · 1 merged this week" accent="var(--terra)" span={2}>
        {[
          { id: "#410", t: "fix race in serverless connector", state: "ready", note: "approved by @devi · awaiting merge", age: "3d" },
          { id: "#406", t: "expose internal::clock for tests",  state: "review", note: "2 comments from @mira · waiting on you", age: "5d" },
          { id: "#401", t: "winit feature flag for examples",   state: "merged", note: "shipped in v0.18.2", age: "2w" },
        ].map(p => (
          <div key={p.id} style={{ padding: "9px 0", borderBottom: "1px solid var(--line)", display: "grid", gridTemplateColumns: "auto 1fr auto auto", gap: 10, alignItems: "center" }}>
            <span style={{ width: 8, height: 8, borderRadius: 999, background:
              p.state === "merged" ? "var(--plum)" : p.state === "ready" ? "var(--sage)" : "var(--gold)" }}/>
            <div>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <code className="mono" style={{ fontSize: 11, color: "var(--mute)" }}>{p.id}</code>
                <span style={{ fontSize: 12.5, fontWeight: 500 }}>{p.t}</span>
              </div>
              <div style={{ fontSize: 11, color: "var(--mute)", marginTop: 2 }}>{p.note}</div>
            </div>
            <span className="mono" style={{ fontSize: 10, color: p.state === "merged" ? "var(--plum)" : p.state === "ready" ? "var(--sage-2)" : "var(--gold)", textTransform: "uppercase", fontWeight: 600 }}>{p.state}</span>
            <span className="mono" style={{ fontSize: 10, color: "var(--mute)" }}>{p.age}</span>
          </div>
        ))}
      </Tile>

      <Tile title="Your tasks" sub="2 assigned" accent="var(--gold)">
        <TaskRow id="#404" t="compact CRDT clock encoding" a="@you" p="P1" age="5d" labels={["perf"]}/>
        <TaskRow id="#391" t="windows arm64 · CI matrix"   a="@you" p="P2" age="2w" labels={["ci"]}/>
      </Tile>

      <Tile title="Reviews waiting" sub="2 on you · sla 14h" accent="var(--terra-2)">
        <TaskRow id="#412" t="passkey-bound migrations · trait split" a="@mira" p="P0" age="2d" labels={["auth"]}/>
        <TaskRow id="#398" t="docs · receipts walkthrough"            a="@jonas" p="P2" age="1w" labels={["docs"]}/>
      </Tile>

      <PulseModule/>
      <RoomsModule/>
      <ReleasesModule/>
      <ReceiptsModule/>
      <ContributeModule/>
      <CustodyModule/>
      <HealthModule/>
    </main>
  </div>
);
window.ProjV5 = ProjV5;
