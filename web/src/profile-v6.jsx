// V6 — NODE OPERATOR (federation peer) — public viewer POV
// Federation health, peering map, ledger replication state, governance posture.
const ProfileV6 = () => {
  const seed = "node-anchor-zrh-001";
  return (
    <Passport kind="Node · federation peer" docNo="N-ZRH01-ANCHR" issued="2024-06-22"
      accent="var(--sky)"
      mrz={[
        "N<<NODE<ANCHOR<ZRH<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<",
        "PEERS<87<REPL<99POINT4<JURISD<CH<EU<<<<<<<<<<<<2",
      ]}>
      <div style={{ padding: "26px 36px", display: "grid", gridTemplateColumns: "auto 1fr 320px", gap: 28, alignItems: "start" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
          <Identicon seed={seed} size={140}/>
          <SubjectStamp kind="node" verified/>
        </div>
        <div>
          <div className="mono" style={{ fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--mute)", marginBottom: 6 }}>Federation peer · validator</div>
          <h1 className="display" style={{ fontSize: 38, fontWeight: 600, letterSpacing: "-0.025em", margin: "0 0 4px", lineHeight: 1.05 }}>anchor.zrh</h1>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 13, color: "var(--ink-2)", marginBottom: 18 }}>
            <span className="mono">peer-id ZRH·001·ANCH</span>
            <span style={{ width: 3, height: 3, borderRadius: 999, background: "var(--line-2)" }}/>
            <span>Zürich · CH</span>
            <span style={{ width: 3, height: 3, borderRadius: 999, background: "var(--line-2)" }}/>
            <span>operated by @anchor</span>
          </div>
          <p style={{ fontSize: 14, color: "var(--ink-2)", lineHeight: 1.6, margin: "0 0 18px", maxWidth: 540 }}>
            Validator for the EU-CH cluster. Replicates the public receipt ledger and arbitrates time-locked transfers. Signs blocks every 6s.
          </p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <RiskTier tier="low"/>
            <span className="chip ghost mono">87 peers</span>
            <span className="chip ghost mono">replication 99.4%</span>
            <span className="chip ghost mono">slashed · 0</span>
            <span className="chip ghost mono">jurisdiction · CH/EU</span>
          </div>
        </div>
        <aside style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <button style={{ padding: "10px 14px", borderRadius: 10, background: "var(--ink)", color: "var(--bg)", fontWeight: 600, fontSize: 13 }}>Peer with this node</button>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            <ActionBtn><I name="audit" size={11}/> Verify proof</ActionBtn>
            <ActionBtn><I name="users" size={11}/> Vouch</ActionBtn>
            <ActionBtn><I name="bookmark" size={11}/> Watch</ActionBtn>
            <ActionBtn danger><I name="flag" size={11}/> Report</ActionBtn>
          </div>
          <div style={{ padding: 12, background: "color-mix(in oklab, var(--sky) 6%, var(--paper))", border: "1px solid color-mix(in oklab, var(--sky) 25%, var(--line))", borderRadius: 10 }}>
            <div className="display" style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--sky)", marginBottom: 4 }}>Latest block</div>
            <code className="mono" style={{ fontSize: 11, color: "var(--ink-2)" }}>#7,442,019</code>
            <div className="mono" style={{ fontSize: 9.5, color: "var(--mute)", marginTop: 2 }}>signed 4s ago · 312 receipts</div>
          </div>
        </aside>
      </div>

      <div style={{ padding: "0 36px 18px", display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 12 }}>
        <Stat label="Uptime · 90d" value="99.94%" sub="2 incidents · 13m total" trend={[100,100,99,100,100,99,100,100,100,99,100,100]} color="var(--sage)"/>
        <Stat label="Block latency" value="180ms" sub="p99 320ms" trend={[200,180,220,180,160,180,170,180,200,180,160,180]} color="var(--ink)"/>
        <Stat label="Storage" value="2.1 TB" sub="full ledger · 6yr" trend={[1.4,1.5,1.6,1.7,1.8,1.9,1.95,2.0,2.0,2.05,2.1,2.1]} color="var(--terra)"/>
        <Stat label="Slashing risk" value="0" sub="0 missed signings · 90d" trend={[0,0,0,0,0,0,0,0,0,0,0,0]} color="var(--gold)"/>
      </div>

      <div style={{ padding: "0 36px 18px", display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 28 }}>
        <div>
          <SectionHeader n="1">Peering map</SectionHeader>
          <PeeringMap/>
        </div>
        <div>
          <SectionHeader n="2">Governance posture</SectionHeader>
          <GovRow what="Slash policy" you="strict" delta="aligned · 86% of cluster"/>
          <GovRow what="Time-lock minimum" you="24h" delta="aligned · 71%"/>
          <GovRow what="Receipt retention" you="6y" delta="exceeds · 4y minimum"/>
          <GovRow what="Censorship resistance" you="non-custodial" delta="committed"/>
          <GovRow what="Fork preference" you="longest-quorum" delta="majority position"/>
          <div style={{ marginTop: 10, padding: 12, background: "var(--bg-2)", borderRadius: 8, fontSize: 11, color: "var(--mute)", lineHeight: 1.5 }}>
            Voted on <b style={{ color: "var(--ink-2)" }}>11 of 12</b> recent governance proposals · last vote <span className="mono" style={{ color: "var(--ink-2)" }}>EIP-cairn-014</span>.
          </div>
        </div>
      </div>

      <div style={{ padding: "0 36px 18px" }}>
        <SectionHeader n="3">Operator lineage &amp; key history</SectionHeader>
        <TrustTimeline range="jun 2024 → may 2026" events={[
          { x: 0.00, type: "join",      label: "joined cluster" },
          { x: 0.10, type: "key",       label: "validator key" },
          { x: 0.22, type: "audit",     label: "audited" },
          { x: 0.36, type: "milestone", label: "1M blocks" },
          { x: 0.50, type: "sanction",  label: "13m outage" },
          { x: 0.58, type: "key",       label: "rotation" },
          { x: 0.74, type: "audit",     label: "re-audited" },
          { x: 0.88, type: "milestone", label: "5M blocks" },
          { x: 0.98, type: "milestone", label: "87 peers" },
        ]}/>
      </div>
    </Passport>
  );
};

const GovRow = ({ what, you, delta }) => (
  <div style={{
    display: "grid", gridTemplateColumns: "1fr auto auto", gap: 10, alignItems: "center",
    padding: "8px 0", borderBottom: "1px solid var(--line)",
  }}>
    <span style={{ fontSize: 12, fontWeight: 600 }}>{what}</span>
    <span className="mono" style={{ fontSize: 11, color: "var(--ink)", padding: "2px 8px",
      background: "var(--bg-2)", borderRadius: 5, border: "1px solid var(--line)" }}>{you}</span>
    <span style={{ fontSize: 10.5, color: "var(--mute)" }}>{delta}</span>
  </div>
);

const PeeringMap = () => (
  <div style={{ position: "relative", padding: 12, border: "1px solid var(--line)", borderRadius: 10, background: "var(--paper)" }}>
    <svg viewBox="0 0 480 220" width="100%" height={220}>
      {/* lat/long-style grid */}
      <g stroke="var(--line-2)" strokeWidth="0.5" opacity="0.5">
        {[40, 80, 120, 160, 200].map(y => <line key={y} x1="0" x2="480" y1={y} y2={y}/>)}
        {[60,120,180,240,300,360,420].map(x => <line key={x} x1={x} x2={x} y1="0" y2="220"/>)}
      </g>
      {/* peer connections */}
      {[
        [240, 100, 80, 60], [240, 100, 320, 50], [240, 100, 400, 80], [240, 100, 100, 160],
        [240, 100, 380, 170], [240, 100, 180, 50], [240, 100, 280, 180],
      ].map((e, i) => <line key={i} x1={e[0]} y1={e[1]} x2={e[2]} y2={e[3]} stroke="var(--sky)" strokeWidth="1" opacity="0.4"/>)}

      {/* center node */}
      <circle cx="240" cy="100" r="9" fill="var(--ink)"/>
      <circle cx="240" cy="100" r="14" fill="none" stroke="var(--ink)" strokeWidth="1" opacity="0.3"/>
      <text x="252" y="103" fill="var(--ink)" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700">anchor.zrh</text>

      {/* peers */}
      {[
        { x: 80,  y: 60,  l: "@oslo",   c: "var(--sage)" },
        { x: 320, y: 50,  l: "@berlin", c: "var(--terra)" },
        { x: 400, y: 80,  l: "@warsaw", c: "var(--gold)" },
        { x: 100, y: 160, l: "@lisbon", c: "var(--plum)" },
        { x: 380, y: 170, l: "@athens", c: "var(--sky)" },
        { x: 180, y: 50,  l: "@dublin", c: "var(--terra-2)" },
        { x: 280, y: 180, l: "@malta",  c: "var(--sage)" },
      ].map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r="5" fill={p.c}/>
          <text x={p.x + 8} y={p.y + 3} fill="var(--ink-2)" fontSize="9" fontFamily="var(--font-mono)">{p.l}</text>
        </g>
      ))}
    </svg>
    <div style={{ display: "flex", gap: 14, marginTop: 8, fontSize: 10.5, color: "var(--mute)", flexWrap: "wrap" }}>
      <span><b style={{ color: "var(--ink)" }}>87</b> direct peers</span>
      <span>· <b style={{ color: "var(--ink)" }}>14</b> validators in EU cluster</span>
      <span>· median RTT <b style={{ color: "var(--ink)" }}>34ms</b></span>
      <span>· stale &gt;30s · <b style={{ color: "var(--ink)" }}>0</b></span>
    </div>
  </div>
);

window.ProfileV6 = ProfileV6;
window.GovRow = GovRow;
window.PeeringMap = PeeringMap;
