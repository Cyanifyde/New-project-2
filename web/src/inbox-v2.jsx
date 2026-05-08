// V2 — Clustered queue: items auto-grouped by area
const InboxV2 = () => {
  const items = INBOX.items;
  const clusters = [
    { id:"auth", title:"3 PRs all touching /auth", sub:"Cairn grouped these because they share files in meadow/auth and shoreline/drift",
      kind:"review", priority:"high",
      ids:["i1","i6","i12"], suggest:"Review together · same context loaded once" },
    { id:"governance", title:"Governance · transfer drift", sub:"Co-sign sequence with time-lock countdown",
      kind:"governance", priority:"high",
      ids:["i3"], suggest:"Co-sign with passkey · ends 16h" },
    { id:"infra", title:"Auth-related infra", sub:"CI failure + node incident overlap",
      kind:"ci", priority:"high",
      ids:["i2","i7"], suggest:"Triage together · 11m old" },
    { id:"discovery", title:"This week's signals", sub:"Trails & low-priority pings",
      kind:"trail", priority:"low",
      ids:["i4","i5","i8","i9","i10","i11"], suggest:"Batch process in 5m" },
  ];

  return (
    <InboxShell searchValue="auto-grouped · cluster:auto label:open">
      <div style={{ padding: "20px 24px 12px" }}>
        <HeroMetric count={3} total={12} things="things blocking your team" />
      </div>

      <div style={{ padding: "12px 24px 24px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        {clusters.map(c => <ClusterCard key={c.id} cluster={c} byId={Object.fromEntries(items.map(i=>[i.id,i]))} />)}
      </div>

      <KeybindStrip />
    </InboxShell>
  );
};

const ClusterCard = ({ cluster, byId }) => {
  const k = KIND[cluster.kind];
  return (
    <article style={{
      padding: 16, borderRadius: 14,
      background: "var(--paper)",
      border: "1px solid " + (cluster.priority === "high" ? "color-mix(in oklab, var(--terra) 30%, var(--line))" : "var(--line)"),
      boxShadow: cluster.priority === "high" ? "0 0 0 4px color-mix(in oklab, var(--terra) 6%, transparent)" : "none",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
        <span style={{ width: 26, height: 26, borderRadius: 8,
          background: "color-mix(in oklab, " + k.color + " 14%, var(--paper))",
          color: k.color,
          border: "1px solid color-mix(in oklab, " + k.color + " 30%, var(--line))",
          display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
          <I name="layers" size={13} sw={2}/>
        </span>
        <span className="chip ghost mono">cluster · {cluster.id}</span>
        {cluster.priority === "high" && <span className="chip" style={{ background: "var(--terra)", color: "#fff", borderColor: "var(--terra)" }}>now</span>}
        <span style={{ marginLeft: "auto", fontSize: 11, color: "var(--mute)" }} className="tnum">{cluster.ids.length} items</span>
      </div>
      <h3 className="display" style={{ fontSize: 17, fontWeight: 600, letterSpacing: "-0.015em", margin: "0 0 4px" }}>{cluster.title}</h3>
      <p style={{ fontSize: 12, color: "var(--mute)", margin: "0 0 12px", lineHeight: 1.5 }}>{cluster.sub}</p>

      <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 12 }}>
        {cluster.ids.slice(0,3).map(id => {
          const it = byId[id]; if (!it) return null;
          const kk = KIND[it.kind];
          return (
            <div key={id} style={{
              display: "grid", gridTemplateColumns: "auto auto 1fr auto", gap: 10, alignItems: "center",
              padding: "8px 10px", borderRadius: 8,
              background: "var(--bg-2)",
            }}>
              <PriorityDot urgency={it.urgency} />
              <span style={{ width: 18, height: 18, borderRadius: 5,
                background: "color-mix(in oklab, " + kk.color + " 14%, var(--paper))",
                color: kk.color,
                display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                <I name={kk.icon} size={9} sw={2.5}/>
              </span>
              <span style={{ fontSize: 12, fontWeight: it.state === "unread" ? 600 : 500,
                whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{it.title}</span>
              <span className="mono" style={{ fontSize: 10, color: "var(--mute)" }}>{it.time}</span>
            </div>
          );
        })}
        {cluster.ids.length > 3 && (
          <div style={{ fontSize: 11, color: "var(--mute)", padding: "0 10px" }}>+ {cluster.ids.length - 3} more</div>
        )}
      </div>

      <div style={{ paddingTop: 10, borderTop: "1px solid var(--line)", display: "flex", alignItems: "center", gap: 8 }}>
        <I name="sparkles" size={11} style={{ color: "var(--terra)" }}/>
        <span style={{ fontSize: 11, color: "var(--mute)", flex: 1 }}>{cluster.suggest}</span>
        <ActionBtn primary>Open cluster <I name="arrow_right" size={10}/></ActionBtn>
      </div>
    </article>
  );
};

window.InboxV2 = InboxV2;
