// V4 — Active huddle (voice/screenshare engaged)
const RoomV4 = () => (
  <div className="cairn-app" style={{ width: 1280, height: 880, background: "var(--bg)", display: "flex" }}>
    <ChannelSidebar voice/>
    <section style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
      <RoomHeader/>
      <HuddleBar speaking="Mira Okafor" screenshare/>
      {/* Screenshare strip */}
      <div style={{ padding: "12px 22px",
        background: "linear-gradient(180deg, var(--bg-2), transparent)",
        borderBottom: "1px solid var(--line)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.7fr 1fr", gap: 12, alignItems: "stretch" }}>
          <ScreensharePanel/>
          <HuddleParticipants/>
        </div>
      </div>
      <div style={{ flex: 1, overflow: "hidden", paddingTop: 4 }}>
        {MSG.daily.slice(2, 6).map((m, i) => <Message key={i} m={m}/>)}
      </div>
      <Composer placeholder="Message #general · others can hear you in the huddle" typing={[{name:"@jonas"}]}/>
    </section>
  </div>
);

const ScreensharePanel = () => (
  <div style={{ background: "var(--ink)", borderRadius: 10, padding: 12, position: "relative", overflow: "hidden", minHeight: 220 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, color: "#f2ede3" }}>
      <span style={{ width: 8, height: 8, borderRadius: 999, background: "var(--terra)" }}/>
      <span style={{ fontSize: 11, fontWeight: 500 }}>Mira is sharing · <span className="mono">runner.rs</span></span>
      <span className="mono" style={{ fontSize: 10, color: "#9c9281", marginLeft: "auto" }}>1080p · 24fps</span>
    </div>
    {/* fake code */}
    <pre className="mono" style={{ margin: 0, color: "#dcd4c5", fontSize: 11, lineHeight: 1.5, fontFamily: "var(--font-mono)" }}>
{`pub fn ensure_once<T: Migration>(
    ctx: &mut Ctx,
    migration: &T,
) -> Result<Outcome> {
    let lock = ctx.acquire(migration.id())?;
    if lock.already_applied() {
        return Ok(Outcome::NoOp);
    }
    let receipt = migration.run(ctx)?;
    ctx.record(&receipt)?;          // ← cursor here
    Ok(Outcome::Applied(receipt))
}`}
    </pre>
    {/* drift cursor */}
    <span style={{ position: "absolute", left: 168, top: 144, width: 14, height: 14, color: "var(--terra)" }}>
      <svg viewBox="0 0 24 24" width="14" height="14"><path d="M3 3 L21 11 L13 13 L11 21 Z" fill="var(--terra)" stroke="var(--paper)" strokeWidth="1"/></svg>
      <span style={{ position: "absolute", left: 14, top: 12, fontSize: 9, padding: "1px 5px", background: "var(--terra)", color: "#fff", borderRadius: 3, whiteSpace: "nowrap", fontFamily: "var(--font-mono)" }}>Mira</span>
    </span>
  </div>
);

const HuddleParticipants = () => (
  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
    {[
      { n: "Mira Okafor", role: "speaking", muted: false, lvl: 12 },
      { n: "Devi Krishnan", role: "listening", muted: false, lvl: 3 },
      { n: "Jonas Vossen", role: "muted", muted: true, lvl: 0 },
      { n: "@releaser", role: "agent · listening", muted: false, lvl: 0, agent: true },
    ].map((p, i) => (
      <div key={i} style={{ position: "relative",
        background: p.role === "speaking" ? "color-mix(in oklab, var(--sage) 12%, var(--paper))" : "var(--paper)",
        border: "1px solid " + (p.role === "speaking" ? "var(--sage-2)" : "var(--line)"),
        borderRadius: 10, padding: 10, display: "flex", alignItems: "center", gap: 10 }}>
        {p.agent ? <AgentBadge name={p.n}/> : <Avatar name={p.n} size={32}/>}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 12, fontWeight: 500 }}>{p.n}</div>
          <div className="mono" style={{ fontSize: 10, color: "var(--mute)" }}>{p.role}</div>
        </div>
        {p.muted
          ? <span style={{ fontSize: 12, color: "var(--mute)" }}>🔇</span>
          : <VoiceMeter/>}
      </div>
    ))}
  </div>
);

window.RoomV4 = RoomV4;
window.ScreensharePanel = ScreensharePanel;
window.HuddleParticipants = HuddleParticipants;
