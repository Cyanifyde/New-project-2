// V1 — Classic firehose · member POV
const RoomV1 = () => (
  <div className="cairn-app" style={{ width: 1280, height: 880, background: "var(--bg)", display: "flex" }}>
    <ChannelSidebar/>
    <section style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
      <RoomHeader/>
      <div style={{ flex: 1, overflow: "hidden", paddingTop: 8 }}>
        <DayDivider label="Today · Thu, May 8"/>
        {MSG.daily.slice(0, 6).map((m, i) => <Message key={i} m={m}/>)}
      </div>
      <Composer typing={[{name:"@devi"}]}/>
    </section>
    <MemberRail/>
  </div>
);

const MemberRail = () => (
  <aside style={{ width: 232, background: "var(--paper)", borderLeft: "1px solid var(--line)",
    display: "flex", flexDirection: "column", flex: "0 0 auto" }}>
    <div style={{ padding: "14px 16px", borderBottom: "1px solid var(--line)" }}>
      <div className="display" style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--mute)" }}>Members · 12</div>
    </div>
    {[
      ["Stewards", ROOM_MEMBERS.filter(m => m.role === "steward")],
      ["Contributors", ROOM_MEMBERS.filter(m => m.role === "contrib").slice(0,4)],
      ["Agents", [{ name: "@releaser", h: "live", role: "agent", status: "active" }, { name: "@auditor", h: "idle", role: "agent", status: "idle" }]],
    ].map(([t, list]) => (
      <div key={t} style={{ padding: "10px 12px", borderBottom: "1px solid var(--line)" }}>
        <div className="mono" style={{ fontSize: 9.5, color: "var(--mute)", textTransform: "uppercase", letterSpacing: "0.08em", padding: "2px 4px", marginBottom: 4 }}>{t}</div>
        {list.map(m => <MemberRow key={m.name} m={m}/>)}
      </div>
    ))}
  </aside>
);

const MemberRow = ({ m }) => (
  <div style={{ padding: "5px 4px", display: "grid", gridTemplateColumns: "auto 1fr", gap: 9, alignItems: "center" }}>
    <div style={{ position: "relative" }}>
      {m.role === "agent" ? <AgentBadge name={m.name}/> : <Avatar name={m.name} size={24}/>}
      {m.role !== "agent" && <span style={{ position: "absolute", right: -1, bottom: -1, width: 8, height: 8, borderRadius: 999,
        background: m.status === "active" ? "var(--sage)" : m.status === "idle" ? "var(--gold)" : "var(--mute-2)",
        border: "2px solid var(--paper)" }}/>}
    </div>
    <div style={{ minWidth: 0 }}>
      <div style={{ fontSize: 12, fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{m.name}</div>
      {m.focus && <div className="mono" style={{ fontSize: 9.5, color: "var(--mute)" }}>· {m.focus}</div>}
    </div>
  </div>
);

window.RoomV1 = RoomV1;
window.MemberRail = MemberRail;
window.MemberRow = MemberRow;
