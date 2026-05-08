// Atlas modules — small dashboard tiles. Composable in any layout.

const StewardRow = ({ name, handle, role, online }) => (
  <div style={{ padding: "8px 0", borderBottom: "1px solid var(--line)", display: "flex", alignItems: "center", gap: 10 }}>
    <div style={{ position: "relative" }}>
      <Avatar name={name} size={28}/>
      <span style={{ position: "absolute", right: -1, bottom: -1, width: 8, height: 8, borderRadius: 999,
        background: online ? "var(--sage)" : "var(--mute-2)", border: "2px solid var(--paper)" }}/>
    </div>
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
        <span style={{ fontSize: 12.5, fontWeight: 500 }}>{name}</span>
        <span className="mono" style={{ fontSize: 10.5, color: "var(--mute)" }}>{handle}</span>
      </div>
      <div style={{ fontSize: 10.5, color: "var(--mute)", marginTop: 1 }}>{role}</div>
    </div>
  </div>
);

const PromptRow = ({ icon, label, sub }) => (
  <div style={{ padding: "8px 0", borderBottom: "1px solid var(--line)", display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 10, alignItems: "center" }}>
    <span style={{ width: 26, height: 26, borderRadius: 6, background: "var(--bg-2)", display: "grid", placeItems: "center", color: "var(--ink-2)" }}>
      <I name={icon} size={12}/>
    </span>
    <div>
      <div style={{ fontSize: 12, fontWeight: 500 }}>{label}</div>
      {sub && <div style={{ fontSize: 10.5, color: "var(--mute)", marginTop: 1 }}>{sub}</div>}
    </div>
    <I name="arrow_right" size={11} style={{ color: "var(--mute)" }}/>
  </div>
);

const Tile = ({ title, sub, span = 1, children, footer, accent }) => (
  <section style={{
    gridColumn: "span " + span,
    background: "var(--paper)",
    border: "1px solid var(--line)",
    borderRadius: 12, overflow: "hidden",
    display: "flex", flexDirection: "column",
    position: "relative",
  }}>
    {accent && <div style={{ position: "absolute", inset: "0 0 auto 0", height: 2, background: accent }}/>}
    <header style={{ padding: "10px 14px 6px", display: "flex", alignItems: "baseline", gap: 8 }}>
      <h3 className="display" style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", margin: 0 }}>{title}</h3>
      {sub && <span className="mono" style={{ fontSize: 10, color: "var(--mute)" }}>· {sub}</span>}
    </header>
    <div style={{ padding: "0 14px 12px", flex: 1 }}>{children}</div>
    {footer && <footer style={{ padding: "8px 14px", borderTop: "1px solid var(--line)", fontSize: 11, color: "var(--mute)", display: "flex", alignItems: "center", gap: 8 }}>{footer}</footer>}
  </section>
);

const IdentityModule = () => (
  <Tile title="Identity" sub="apache-2.0 + receipts addendum" span={2} accent="var(--terra)">
    <div style={{ display: "flex", alignItems: "flex-start", gap: 16, paddingTop: 6 }}>
      <Identicon seed="shoreline-drift" size={72}/>
      <div style={{ flex: 1, minWidth: 0 }}>
        <h2 className="display" style={{ fontSize: 22, fontWeight: 600, letterSpacing: "-0.02em", margin: "0 0 4px" }}>shoreline / drift</h2>
        <p style={{ fontSize: 12.5, color: "var(--ink-2)", margin: "0 0 8px", lineHeight: 1.5 }}>
          Offline-first database with passkey-bound migrations and signed receipts.
        </p>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          <span className="chip ghost mono">rust</span>
          <span className="chip ghost mono">webauthn</span>
          <span className="chip ghost mono">crdt</span>
          <span className="chip ghost mono">embedded</span>
        </div>
      </div>
      <QRBlock size={56} seed="shoreline-drift"/>
    </div>
  </Tile>
);

const CustodyModule = () => (
  <Tile title="Custody" sub="2-of-3 quorum · 24h time-lock" accent="var(--sage)">
    <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 6, marginBottom: 8 }}>
      {[
        { n: "Mira", on: true }, { n: "Devi", on: true }, { n: "Jonas", on: false },
      ].map((p, i) => (
        <div key={i} style={{ position: "relative" }}>
          <Avatar name={p.n} size={28}/>
          <span style={{ position: "absolute", right: -1, bottom: -1, width: 8, height: 8, borderRadius: 999,
            background: p.on ? "var(--sage)" : "var(--mute-2)", border: "2px solid var(--paper)" }}/>
        </div>
      ))}
      <span style={{ marginLeft: "auto", fontSize: 11, color: "var(--mute)" }} className="mono">3 keys</span>
    </div>
    <div style={{ fontSize: 11, color: "var(--ink-2)", lineHeight: 1.5 }}>
      Last quorum action <b>16h ago</b> · key rotation <span className="mono">apr 2025</span> · receipt <span className="mono" style={{ color: "var(--ink)" }}>R·9LX1</span>
    </div>
  </Tile>
);

const HealthModule = () => (
  <Tile title="Health" sub="ci · main · 14 of 14 jobs" accent="var(--sage)">
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, paddingTop: 6 }}>
      <Mini l="CI" v="passing" sub="42s" ok/>
      <Mini l="Coverage" v="86%" sub="+1.2%" ok/>
      <Mini l="Incidents" v="0" sub="none open" ok/>
      <Mini l="Last release" v="v0.18.2" sub="3d ago" ok/>
    </div>
  </Tile>
);

const Mini = ({ l, v, sub, ok }) => (
  <div style={{ padding: "8px 10px", background: "var(--bg-2)", borderRadius: 8 }}>
    <div className="mono" style={{ fontSize: 9.5, color: "var(--mute)", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 600 }}>{l}</div>
    <div className="display" style={{ fontSize: 16, fontWeight: 600, letterSpacing: "-0.015em", marginTop: 2, color: ok ? "var(--ink)" : "var(--terra-2)" }}>{v}</div>
    <div style={{ fontSize: 10, color: "var(--mute)" }}>{sub}</div>
  </div>
);

const VelocityModule = () => (
  <Tile title="Velocity" sub="rolling 30d medians" accent="var(--gold)">
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, paddingTop: 6 }}>
      <Velocity label="Time-to-review" value="2h 14m" sparkData={[6,5,4,3,4,3,2,3,2,2,3,2]} delta="↓ 38%" good/>
      <Velocity label="Time-to-merge" value="6h 42m" sparkData={[12,10,8,9,7,8,6,7,6,7,6,7]} delta="↓ 22%" good/>
      <Velocity label="Patches / wk" value="11" sparkData={[6,8,9,10,9,11,12,10,11,13,12,11]} delta="↑ 18%" good/>
      <Velocity label="Open patches" value="14" sparkData={[18,16,15,14,15,14,13,14,15,14,13,14]} delta="↓ 4" good/>
    </div>
  </Tile>
);

const Velocity = ({ label, value, sparkData, delta, good }) => (
  <div style={{ padding: "8px 10px", background: "var(--bg-2)", borderRadius: 8 }}>
    <div className="mono" style={{ fontSize: 9.5, color: "var(--mute)", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 600 }}>{label}</div>
    <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginTop: 2 }}>
      <span className="display tnum" style={{ fontSize: 18, fontWeight: 600, letterSpacing: "-0.015em" }}>{value}</span>
      <Sparkline data={sparkData} stroke={good ? "var(--sage)" : "var(--terra)"} w={50} h={18}/>
    </div>
    <div style={{ fontSize: 10, color: good ? "var(--sage-2)" : "var(--terra-2)", fontFamily: "var(--font-mono)" }}>{delta}</div>
  </div>
);

const StewardsModule = ({ steward }) => (
  <Tile title="Stewards" sub="@meadow-collective" footer={<><span>38 contributors · 14 active 30d</span><span style={{marginLeft:"auto"}}>bus factor <b style={{color:"var(--sage-2)"}}>3</b></span></>}>
    <StewardRow name="Mira Okafor" handle="@mira" role="lead · auth · receipts" online={steward !== "mira"}/>
    <StewardRow name="Devi Krishnan" handle="@devi" role="runtime · CRDT" online/>
    <StewardRow name="Jonas Vossen" handle="@jonas" role="docs · DX" online={false}/>
  </Tile>
);

const ContributeModule = () => (
  <Tile title="Contribute" sub="entry points">
    <PromptRow icon="audit" label="4 good-first-patch open" sub="onboarding-friendly tasks"/>
    <PromptRow icon="users" label="Pair with a steward" sub="@mira hosts wed 14:00 UTC"/>
    <PromptRow icon="check" label="Help triage · 28 open"/>
    <PromptRow icon="doc"   label="Docs · 6 stubs"/>
  </Tile>
);

const RoomsModule = () => (
  <Tile title="Active rooms" sub="3 live · ephemeral">
    {[
      { name: "#general",       n: 12, who: "@mira, @devi +10", topic: "v0.19 plan", color: "var(--sage)" },
      { name: "#auth",          n: 4,  who: "@devi, @jonas +2", topic: "passkey rotation policy", color: "var(--terra)" },
      { name: "#crdt-rfc",      n: 7,  who: "@mira +6",         topic: "merge order proposal", color: "var(--plum)" },
    ].map((r, i) => (
      <div key={i} style={{ padding: "8px 0", borderBottom: "1px solid var(--line)", display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ width: 8, height: 8, borderRadius: 999, background: r.color, boxShadow: "0 0 0 3px color-mix(in oklab, " + r.color + " 22%, transparent)" }}/>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span className="mono" style={{ fontSize: 12, fontWeight: 600 }}>{r.name}</span>
            <span style={{ fontSize: 11, color: "var(--mute)" }}>· {r.topic}</span>
          </div>
          <div className="mono" style={{ fontSize: 10, color: "var(--mute)", marginTop: 2 }}>{r.who}</div>
        </div>
        <span className="mono tnum" style={{ fontSize: 11, color: "var(--ink-2)" }}>{r.n}</span>
      </div>
    ))}
  </Tile>
);

const TasksModule = ({ compact }) => (
  <Tile title="Open tasks" sub="28 · 4 P0">
    {[
      { id: "#412", t: "passkey-bound migrations · finalize trait split", a: "@mira", p: "P0", age: "2d", labels: ["auth"] },
      { id: "#410", t: "race in serverless connector",               a: "@amir", p: "P0", age: "3d", labels: ["bug"] },
      { id: "#404", t: "compact CRDT clock encoding",                 a: "@devi", p: "P1", age: "5d", labels: ["perf"] },
      { id: "#398", t: "docs · receipts walkthrough",                 a: "@jonas",p: "P2", age: "1w", labels: ["docs"] },
      ...(compact ? [] : [
        { id: "#391", t: "windows arm64 · CI matrix",                 a: "—",     p: "P2", age: "2w", labels: ["ci"] },
      ]),
    ].map(t => <TaskRow key={t.id} {...t}/>)}
  </Tile>
);

const TaskRow = ({ id, t, a, p, age, labels }) => {
  const c = p === "P0" ? "var(--terra)" : p === "P1" ? "var(--gold)" : "var(--mute-2)";
  return (
    <div style={{ padding: "7px 0", borderBottom: "1px solid var(--line)", display: "grid", gridTemplateColumns: "auto auto 1fr auto auto", gap: 10, alignItems: "center" }}>
      <span style={{ width: 6, height: 6, borderRadius: 999, background: c }}/>
      <code className="mono" style={{ fontSize: 10.5, color: "var(--mute)" }}>{id}</code>
      <span style={{ fontSize: 12, color: "var(--ink-2)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{t}</span>
      <span className="mono" style={{ fontSize: 10, color: "var(--mute)" }}>{a}</span>
      <span className="mono" style={{ fontSize: 10, color: "var(--mute)" }}>{age}</span>
    </div>
  );
};

// --- Patch stack visual (the Git graph variant) ---
const PatchStackModule = ({ size = "md" }) => (
  <Tile title="Patch stacks" sub="14 open · 3 ready" span={size === "lg" ? 2 : 1} accent="var(--terra)">
    <div style={{ paddingTop: 6 }}>
      <PatchGraph compact={size !== "lg"}/>
    </div>
  </Tile>
);

const PatchGraph = ({ compact }) => {
  // Stacked patch series visualization.
  const stacks = [
    {
      name: "auth/passkey-bound",
      author: "@mira",
      patches: [
        { id: "#412", t: "migration receipts trait split", state: "ready" },
        { id: "#411", t: "WebAuthn assertion in envelope",  state: "ready" },
        { id: "#409", t: "passkey runner --unsigned flag",  state: "review" },
      ],
    },
    {
      name: "runtime/crdt-clock",
      author: "@devi",
      patches: [
        { id: "#404", t: "compact CRDT clock encoding", state: "review" },
        { id: "#403", t: "merge-order RFC ↑ proposal", state: "draft" },
      ],
    },
    {
      name: "docs/receipts",
      author: "@jonas",
      patches: [
        { id: "#398", t: "receipts walkthrough", state: "draft" },
      ],
    },
  ];
  const stateColor = s => s === "ready" ? "var(--sage)" : s === "review" ? "var(--gold)" : "var(--mute-2)";
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      {stacks.map((s, si) => (
        <div key={si}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
            <I name="fork" size={11} style={{ color: "var(--mute)" }}/>
            <span className="mono" style={{ fontSize: 11, fontWeight: 600 }}>{s.name}</span>
            <span className="mono" style={{ fontSize: 10, color: "var(--mute)" }}>· {s.author}</span>
            <span style={{ marginLeft: "auto", fontSize: 10, color: "var(--mute)" }} className="mono">{s.patches.length} patches</span>
          </div>
          <div style={{ position: "relative", paddingLeft: 16 }}>
            {/* spine */}
            <div style={{ position: "absolute", left: 5, top: 8, bottom: 8, width: 2, background: "var(--line-2)" }}/>
            {s.patches.map((p, i) => (
              <div key={i} style={{ display: "grid", gridTemplateColumns: "auto auto 1fr auto", gap: 10, alignItems: "center", padding: "5px 0", position: "relative" }}>
                <span style={{ position: "absolute", left: -16, top: "50%", marginTop: -5,
                  width: 10, height: 10, borderRadius: 999,
                  background: stateColor(p.state),
                  border: "2px solid var(--paper)",
                  boxShadow: "0 0 0 1px var(--line)" }}/>
                <code className="mono" style={{ fontSize: 10.5, color: "var(--mute)" }}>{p.id}</code>
                <span style={{ fontSize: 11.5, color: "var(--ink-2)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.t}</span>
                <span/>
                <span className="mono" style={{ fontSize: 9.5, color: stateColor(p.state) === "var(--mute-2)" ? "var(--mute)" : stateColor(p.state), textTransform: "uppercase", fontWeight: 600 }}>{p.state}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

const ReleasesModule = () => (
  <Tile title="Releases" sub="42 lifetime · semver">
    {[
      { v: "v0.18.2", d: "3d ago",  who: "@devi",  notes: "race fix in serverless connector",       cur: true },
      { v: "v0.18.1", d: "2w ago",  who: "@mira",  notes: "passkey envelope · stable" },
      { v: "v0.18.0", d: "5w ago",  who: "@mira",  notes: "passkey-bound migrations" },
      { v: "v0.17.4", d: "9w ago",  who: "@devi",  notes: "CRDT merge perf · 2.4x" },
    ].map((r, i) => (
      <div key={i} style={{ padding: "8px 0", borderBottom: "1px solid var(--line)", display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 10, alignItems: "center" }}>
        <span style={{ width: 8, height: 8, borderRadius: 999, background: r.cur ? "var(--terra)" : "var(--mute-2)" }}/>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span className="mono" style={{ fontSize: 12, fontWeight: 600 }}>{r.v}</span>
            {r.cur && <span className="chip" style={{ background: "var(--terra)", color: "#fff", borderColor: "var(--terra)", fontSize: 9 }}>current</span>}
          </div>
          <div style={{ fontSize: 11, color: "var(--mute)" }}>{r.notes} · {r.who}</div>
        </div>
        <span className="mono" style={{ fontSize: 10, color: "var(--mute)" }}>{r.d}</span>
      </div>
    ))}
  </Tile>
);

const DocsModule = () => (
  <Tile title="Docs" sub="entry points">
    {[
      { icon: "doc", l: "Quick start", sub: "5 min · cargo add → first migration" },
      { icon: "code", l: "API reference", sub: "auto-generated · v0.18" },
      { icon: "users", l: "Recipes", sub: "12 · sync, encryption, replication" },
      { icon: "shield", l: "Receipts protocol", sub: "spec · v2 stable" },
    ].map((d, i) => <PromptRow key={i} icon={d.icon} label={d.l} sub={d.sub}/>)}
  </Tile>
);

const GovernanceModule = () => (
  <Tile title="Governance" sub="2 open proposals" accent="var(--ink)">
    {[
      { id: "GP-014", t: "Adopt 7-day time-lock for breaking-change releases", state: "voting", end: "ends in 4d", co: "2/3" },
      { id: "GP-013", t: "Sponsor @harbor for q2 audit · €18k",              state: "discuss", end: "open", co: "—" },
    ].map(p => (
      <div key={p.id} style={{ padding: "8px 0", borderBottom: "1px solid var(--line)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
          <code className="mono" style={{ fontSize: 10.5, color: "var(--mute)" }}>{p.id}</code>
          <span className="chip" style={{ background: p.state === "voting" ? "var(--gold)" : "var(--bg-2)",
            color: p.state === "voting" ? "#fff" : "var(--ink-2)",
            borderColor: p.state === "voting" ? "var(--gold)" : "var(--line)",
            fontSize: 9 }}>{p.state}</span>
          <span style={{ marginLeft: "auto", fontSize: 10, color: "var(--mute)" }} className="mono">{p.end}</span>
        </div>
        <div style={{ fontSize: 12, color: "var(--ink-2)", lineHeight: 1.4 }}>{p.t}</div>
        {p.co !== "—" && <div className="mono" style={{ fontSize: 10, color: "var(--mute)", marginTop: 4 }}>quorum {p.co}</div>}
      </div>
    ))}
  </Tile>
);

const PackagesModule = () => (
  <Tile title="Packages" sub="6 published">
    {[
      { name: "drift",        reg: "crates.io", v: "0.18.2", dl: "412k/mo" },
      { name: "drift-cli",    reg: "crates.io", v: "0.18.2", dl: "84k/mo" },
      { name: "@drift/wasm",  reg: "npm",       v: "0.18.0", dl: "22k/wk" },
      { name: "drift-server", reg: "ghcr.io",   v: "0.18.2", dl: "—" },
    ].map((p, i) => (
      <div key={i} style={{ padding: "7px 0", borderBottom: "1px solid var(--line)", display: "grid", gridTemplateColumns: "auto 1fr auto auto", gap: 10, alignItems: "center" }}>
        <I name="pkg" size={12} style={{ color: "var(--mute)" }}/>
        <span className="mono" style={{ fontSize: 11.5, fontWeight: 600 }}>{p.name}</span>
        <span className="mono" style={{ fontSize: 10, color: "var(--mute)" }}>{p.reg} · {p.v}</span>
        <span className="mono" style={{ fontSize: 10, color: "var(--ink-2)" }}>{p.dl}</span>
      </div>
    ))}
  </Tile>
);

const ReceiptsModule = () => (
  <Tile title="Project receipts" sub="live · last 24h" accent="var(--terra)">
    <ReceiptsRibbon receipts={[
      { t: "00:14", what: "merged #412 by @mira", hash: "R·8K2P", color: "var(--ink)" },
      { t: "01:08", what: "v0.18.2 released",     hash: "R·9LX1", color: "var(--terra)" },
      { t: "02:21", what: "key rotated",          hash: "R·1AAS", color: "var(--gold)" },
      { t: "03:00", what: "audit · clean",        hash: "R·R44L", color: "var(--plum)" },
      { t: "04:42", what: "vouched @harbor",      hash: "R·7M3Q", color: "var(--sage)" },
    ]}/>
    <div style={{ marginTop: 8, fontSize: 11, color: "var(--mute)", lineHeight: 1.5 }}>
      Every signed action — merge, release, key rotation, audit — emits a public receipt. <span className="mono" style={{ color: "var(--ink-2)" }}>1,422</span> in the last 30 days.
    </div>
  </Tile>
);

const PulseModule = () => (
  <Tile title="Built today" sub="live activity heartbeat" accent="var(--sage)">
    <div style={{ display: "flex", alignItems: "flex-end", gap: 2, height: 56, padding: "8px 0" }}>
      {[3,5,4,2,3,6,4,7,9,11,14,12,9,8,6,5,7,9,11,14,16,18,14,11].map((v, i) => (
        <div key={i} style={{
          flex: 1, height: (v / 18) * 100 + "%",
          background: i > 18 ? "var(--terra)" : "color-mix(in oklab, var(--terra) 60%, var(--paper))",
          borderRadius: 1.5,
        }}/>
      ))}
    </div>
    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "var(--mute)", fontFamily: "var(--font-mono)" }}>
      <span>00:00</span><span>06:00</span><span>12:00</span><span style={{ color: "var(--terra-2)" }}>now</span>
    </div>
    <div style={{ marginTop: 6, fontSize: 11, color: "var(--ink-2)", lineHeight: 1.4 }}>
      <b>14 commits</b> · <b>3 patches</b> · <b>1 release</b> in the last 24h.
    </div>
  </Tile>
);

window.Tile = Tile;
window.IdentityModule = IdentityModule;
window.CustodyModule = CustodyModule;
window.HealthModule = HealthModule;
window.VelocityModule = VelocityModule;
window.StewardsModule = StewardsModule;
window.ContributeModule = ContributeModule;
window.RoomsModule = RoomsModule;
window.TasksModule = TasksModule;
window.PatchStackModule = PatchStackModule;
window.PatchGraph = PatchGraph;
window.ReleasesModule = ReleasesModule;
window.DocsModule = DocsModule;
window.GovernanceModule = GovernanceModule;
window.PackagesModule = PackagesModule;
window.ReceiptsModule = ReceiptsModule;
window.PulseModule = PulseModule;
