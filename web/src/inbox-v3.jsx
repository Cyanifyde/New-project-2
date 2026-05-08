// V3 — Bulk triage: multi-select with sticky bulk bar
const InboxV3 = () => {
  const items = INBOX.items;
  const selected = new Set(["i4","i5","i9","i11","i12"]);

  return (
    <InboxShell searchValue="bucket:later type:trail,sponsor,security">
      <div style={{ padding: "12px 24px", borderBottom: "1px solid var(--line)",
        background: "color-mix(in oklab, var(--terra) 5%, var(--bg))",
        display: "flex", alignItems: "center", gap: 14 }}>
        <span style={{ width: 16, height: 16, borderRadius: 4, background: "var(--terra)",
          display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
          <I name="check" size={10} sw={3} style={{ color: "#fff" }}/></span>
        <span className="display" style={{ fontSize: 14, fontWeight: 600 }}>{selected.size} items selected</span>
        <span style={{ fontSize: 11, color: "var(--mute)" }}>· spans 3 types · 2 days range</span>
        <div style={{ flex: 1 }}/>
        <ActionBtn><I name="check" size={10}/> Mark read <Kbd dim>⇧I</Kbd></ActionBtn>
        <ActionBtn><I name="clock" size={10}/> Snooze 7d <Kbd dim>s</Kbd></ActionBtn>
        <ActionBtn><I name="users" size={10}/> Delegate <Kbd dim>d</Kbd></ActionBtn>
        <ActionBtn primary><I name="x" size={10}/> Archive {selected.size} <Kbd dim>e</Kbd></ActionBtn>
      </div>

      <div style={{ flex: 1, padding: "12px 24px 24px" }}>
        <SectionHeading l="Suggested batch" sub="Cairn thinks these can be archived together" terra />
        {items.filter(i=>selected.has(i.id)).map(it => <BulkRow key={it.id} it={it} selected />)}

        <div style={{ height: 14 }}/>
        <SectionHeading l="Other open items" sub="Click to add to batch" />
        {items.filter(i=>!selected.has(i.id)).map(it => <BulkRow key={it.id} it={it} />)}
      </div>

      <KeybindStrip />
    </InboxShell>
  );
};

const SectionHeading = ({ l, sub, terra }) => (
  <div style={{ display: "flex", alignItems: "baseline", gap: 12, padding: "8px 4px", borderBottom: "1px solid var(--line)", marginBottom: 4 }}>
    <h3 className="display" style={{ fontSize: 12, fontWeight: 700, margin: 0, letterSpacing: "0.06em", textTransform: "uppercase",
      color: terra ? "var(--terra-2)" : "var(--ink-2)" }}>{l}</h3>
    <span style={{ fontSize: 11, color: "var(--mute)" }}>· {sub}</span>
  </div>
);

const BulkRow = ({ it, selected }) => {
  const k = KIND[it.kind];
  return (
    <div style={{
      display: "grid", gridTemplateColumns: "16px 16px 24px 90px 1fr 100px 56px",
      gap: 12, alignItems: "center", padding: "10px 8px",
      background: selected ? "color-mix(in oklab, var(--terra) 6%, transparent)" : "transparent",
      borderBottom: "1px solid var(--line)",
    }}>
      <span style={{
        width: 14, height: 14, borderRadius: 4,
        border: "1.5px solid " + (selected ? "var(--terra)" : "var(--line-2)"),
        background: selected ? "var(--terra)" : "transparent",
        display: "inline-flex", alignItems: "center", justifyContent: "center",
      }}>{selected && <I name="check" size={9} sw={3} style={{ color: "#fff" }}/>}</span>
      <PriorityDot urgency={it.urgency} />
      <span style={{ width: 22, height: 22, borderRadius: 6,
        background: "color-mix(in oklab, " + k.color + " 12%, var(--paper))",
        color: k.color,
        display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
        <I name={k.icon} size={11} sw={2}/></span>
      <span className="mono" style={{ fontSize: 10, color: "var(--mute)" }}>{it.from}</span>
      <span style={{ fontSize: 13, fontWeight: it.state === "unread" ? 600 : 500,
        whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", color: it.state === "unread" ? "var(--ink)" : "var(--ink-2)" }}>{it.title}</span>
      <span className="mono" style={{ fontSize: 10, color: "var(--mute)" }}>{it.repo}</span>
      <span className="mono" style={{ fontSize: 10, color: "var(--mute)", textAlign: "right" }}>{it.time}</span>
    </div>
  );
};

window.InboxV3 = InboxV3;
