// V6 — Live cursors + ephemeral typing (collaborative-doc metaphor)
const RoomV6 = () => (
  <div className="cairn-app" style={{ width: 1280, height: 880, background: "var(--bg)", display: "flex" }}>
    <ChannelSidebar/>
    <section style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0, position: "relative" }}>
      <RoomHeader ext={
        <ActionBtn primary><I name="users" size={10}/> Live · 6</ActionBtn>
      }/>
      {/* Live presence strip */}
      <div style={{ padding: "8px 22px", borderBottom: "1px solid var(--line)",
        background: "var(--paper)",
        display: "flex", alignItems: "center", gap: 12 }}>
        <span className="mono" style={{ fontSize: 10, color: "var(--mute)" }}>HERE NOW</span>
        {[
          { n: "Mira",    c: "var(--terra)",  doing: "writing reply"  },
          { n: "Devi",    c: "var(--sage)",   doing: "reading 09:18"  },
          { n: "Jonas",   c: "var(--sky)",    doing: "scrolling"      },
          { n: "Lina",    c: "var(--gold)",   doing: "reacting 🌊"     },
          { n: "Amir",    c: "var(--plum)",   doing: "you · here"     },
          { n: "@releaser", c: "var(--ink)",  doing: "watching",      agent: true },
        ].map((p, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 8, height: 8, borderRadius: 999, background: p.c,
              boxShadow: "0 0 0 0 " + p.c, animation: "pulse 1.6s ease-out infinite",
              animationDelay: (i * 0.2) + "s" }}/>
            <span style={{ fontSize: 11, fontWeight: 500 }}>{p.n}</span>
            <span className="mono" style={{ fontSize: 9.5, color: "var(--mute)" }}>· {p.doing}</span>
          </div>
        ))}
      </div>
      <div style={{ flex: 1, overflow: "hidden", paddingTop: 4, position: "relative" }}>
        {/* messages */}
        {MSG.daily.slice(0, 5).map((m, i) => <Message key={i} m={m}/>)}
        {/* Live cursors floating over content */}
        <FloatingCursor name="Mira" color="var(--terra)" x={420} y={120}/>
        <FloatingCursor name="Devi" color="var(--sage)" x={680} y={210}/>
        <FloatingCursor name="Jonas" color="var(--sky)" x={210} y={310}/>
        <FloatingCursor name="Lina" color="var(--gold)" x={520} y={410} reaction="🌊"/>
        {/* Mid-stream typing indicators positioned where users are about to post */}
        <InlineTypingRow name="Mira Okafor" color="var(--terra)" t="09:50"/>
      </div>
      <Composer placeholder="Mira is replying… your message will queue after"
        typing={[{name:"@mira"},{name:"@devi"}]}/>
    </section>
    <MemberRail/>
  </div>
);

const FloatingCursor = ({ name, color, x, y, reaction }) => (
  <div style={{ position: "absolute", left: x, top: y, pointerEvents: "none", zIndex: 4,
    animation: "drift 2.2s ease-in-out infinite alternate" }}>
    <svg width={16} height={16} viewBox="0 0 24 24"><path d="M3 3 L21 11 L13 13 L11 21 Z" fill={color} stroke="var(--paper)" strokeWidth="1"/></svg>
    <span style={{ position: "absolute", left: 16, top: 14, fontSize: 9, padding: "2px 6px",
      background: color, color: "#fff", borderRadius: 4, whiteSpace: "nowrap", fontFamily: "var(--font-mono)", fontWeight: 600 }}>
      {name}{reaction ? " · " + reaction : ""}
    </span>
  </div>
);

const InlineTypingRow = ({ name, color, t }) => (
  <div style={{ padding: "6px 22px", display: "grid", gridTemplateColumns: "44px 1fr", gap: 12,
    background: "color-mix(in oklab, " + color + " 5%, transparent)",
    borderLeft: "2px solid " + color }}>
    <Avatar name={name} size={32}/>
    <div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 4 }}>
        <span style={{ fontSize: 13, fontWeight: 600 }}>{name}</span>
        <span className="mono" style={{ fontSize: 10, color: "var(--mute)" }}>{t} · live</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 12.5, color: "var(--mute)" }}>
        <TypingDots/>
        <span style={{ fontStyle: "italic" }}>"yes. branched. continue there →"</span>
        <span className="mono" style={{ fontSize: 10, color: "var(--mute-2)" }}>(visible to you · not yet sent)</span>
      </div>
    </div>
  </div>
);

window.RoomV6 = RoomV6;
window.FloatingCursor = FloatingCursor;
