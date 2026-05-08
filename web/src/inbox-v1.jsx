// V1 — Triage queue (Superhuman-style, time-bucketed, keyboard-first)
const InboxV1 = () => {
  const items = INBOX.items;
  const groups = [
    { k:"now", l:"Now", sub:"Blocking · SLA window", items: items.filter(i=>i.bucket==="now") },
    { k:"today", l:"Today", sub:"Should clear by EOD", items: items.filter(i=>i.bucket==="today") },
    { k:"week", l:"This week", sub:"Steady state", items: items.filter(i=>i.bucket==="week") },
    { k:"later", l:"Later", sub:"Lower priority", items: items.filter(i=>i.bucket==="later") },
  ];
  const focusId = "i1";

  return (
    <InboxShell>
      <div style={{ padding: "20px 24px 12px" }}>
        <HeroMetric count={3} total={12} things="things blocking your team" />
      </div>

      <div style={{ flex: 1, padding: "8px 24px 24px", overflow: "hidden" }}>
        {groups.map(g => (
          <div key={g.k} style={{ marginBottom: 22 }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 12, padding: "10px 4px 8px", borderBottom: "1px solid var(--line)" }}>
              <h3 className="display" style={{ fontSize: 13, fontWeight: 700, margin: 0, letterSpacing: "0.04em", textTransform: "uppercase",
                color: g.k === "now" ? "var(--terra-2)" : "var(--ink-2)" }}>{g.l}</h3>
              <span className="tnum mono" style={{ fontSize: 10, color: "var(--mute)" }}>{g.items.length}</span>
              <span style={{ fontSize: 11, color: "var(--mute)" }}>· {g.sub}</span>
              <div style={{ flex: 1 }} />
              {g.k === "now" && <span className="chip" style={{ background: "var(--terra)", color: "#fff", borderColor: "var(--terra)", fontSize: 10 }}>auto-prioritized</span>}
            </div>
            {g.items.map((it, idx) => <InboxRow key={it.id} it={it} focused={it.id === focusId} idx={idx} />)}
          </div>
        ))}
      </div>

      <KeybindStrip />
    </InboxShell>
  );
};

const InboxRow = ({ it, focused, idx }) => {
  const k = KIND[it.kind];
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "16px 28px 92px 1fr 220px 56px",
      alignItems: "center", gap: 14,
      padding: "11px 14px",
      background: focused ? "color-mix(in oklab, var(--terra) 7%, var(--paper))" : "transparent",
      borderRadius: 8,
      borderLeft: "2px solid " + (focused ? "var(--terra)" : "transparent"),
      marginLeft: -2,
      borderBottom: "1px solid var(--line)",
      position: "relative",
    }}>
      <PriorityDot urgency={it.urgency} />
      <span style={{
        width: 22, height: 22, borderRadius: 6,
        background: "color-mix(in oklab, " + k.color + " 12%, var(--paper))",
        color: k.color,
        display: "inline-flex", alignItems: "center", justifyContent: "center",
        border: "1px solid color-mix(in oklab, " + k.color + " 22%, var(--line))",
      }}><I name={k.icon} size={11} sw={2}/></span>
      <div style={{ display: "flex", alignItems: "center", gap: 6, minWidth: 0 }}>
        <Avatar name={it.from} size={20} />
        <span className="mono" style={{ fontSize: 10, color: "var(--mute)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{it.from}</span>
      </div>
      <div style={{ minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 2 }}>
          <span className="display" style={{
            fontSize: 14, fontWeight: it.state === "unread" ? 600 : 500,
            letterSpacing: "-0.01em",
            whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
            color: it.state === "unread" ? "var(--ink)" : "var(--ink-2)",
          }}>{it.title}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 11, color: "var(--mute)" }}>
          <span className="mono">{it.repo}</span>
          {it.reasons.map((r,i)=>(
            <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
              <span style={{ width: 3, height: 3, borderRadius: 999, background: "var(--line-2)" }} />
              {r}
            </span>
          ))}
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 6 }}>
        {focused ? (
          <>
            <ActionBtn primary><I name="check" size={10} sw={2.5}/> Approve <Kbd dim>⏎</Kbd></ActionBtn>
            <ActionBtn>Comment <Kbd dim>r</Kbd></ActionBtn>
            <ActionBtn><I name="clock" size={10}/></ActionBtn>
          </>
        ) : (
          <>
            {it.meta.slice(0,2).map((m,i) => <span key={i} className="chip ghost mono" style={{ fontSize: 9 }}>{m}</span>)}
          </>
        )}
      </div>
      <div className="mono" style={{ fontSize: 10, color: "var(--mute)", textAlign: "right" }}>{it.time}</div>
    </div>
  );
};

const KeybindStrip = () => (
  <footer style={{
    padding: "10px 24px", borderTop: "1px solid var(--line)",
    background: "var(--bg-2)",
    display: "flex", alignItems: "center", gap: 18, fontSize: 11, color: "var(--mute)",
  }}>
    <span style={{ display: "flex", alignItems: "center", gap: 5 }}><Kbd>j</Kbd><Kbd>k</Kbd> navigate</span>
    <span style={{ display: "flex", alignItems: "center", gap: 5 }}><Kbd>⏎</Kbd> open</span>
    <span style={{ display: "flex", alignItems: "center", gap: 5 }}><Kbd>e</Kbd> archive</span>
    <span style={{ display: "flex", alignItems: "center", gap: 5 }}><Kbd>s</Kbd> snooze</span>
    <span style={{ display: "flex", alignItems: "center", gap: 5 }}><Kbd>d</Kbd> delegate</span>
    <span style={{ display: "flex", alignItems: "center", gap: 5 }}><Kbd>r</Kbd> reply</span>
    <span style={{ display: "flex", alignItems: "center", gap: 5 }}><Kbd>x</Kbd> select</span>
    <span style={{ display: "flex", alignItems: "center", gap: 5 }}><Kbd>⇧F</Kbd> focus mode</span>
    <div style={{ flex: 1 }} />
    <span>triage time · <span className="tnum" style={{ color: "var(--ink-2)" }}>2m 14s</span></span>
  </footer>
);

window.InboxV1 = InboxV1;
