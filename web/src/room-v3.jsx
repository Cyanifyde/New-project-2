// V3 — First-time visitor · room preview / lobby
const RoomV3 = () => (
  <div className="cairn-app" style={{ width: 1280, height: 880, background: "var(--bg)", display: "flex" }}>
    {/* Sidebar dimmed — visitor doesn't have a workspace yet */}
    <aside style={{ width: 232, background: "var(--bg-2)", borderRight: "1px solid var(--line)",
      padding: 16, opacity: 0.6, display: "flex", flexDirection: "column", flex: "0 0 auto" }}>
      <Identicon seed="shoreline-drift" size={36}/>
      <div className="display" style={{ marginTop: 10, fontSize: 14, fontWeight: 600 }}>shoreline / drift</div>
      <div className="mono" style={{ fontSize: 9.5, color: "var(--mute)" }}>preview · join to see all rooms</div>
      <div style={{ marginTop: 22 }}>
        {["general","auth","crdt-rfc","docs","incidents"].map(c => (
          <div key={c} style={{ padding: "5px 10px", display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 8,
            color: c === "general" ? "var(--ink)" : "var(--mute)", fontSize: 12.5 }}>
            <span className="mono">#</span>
            <span>{c}</span>
            {c !== "general" && <I name="lock" size={10}/>}
          </div>
        ))}
      </div>
    </aside>
    <section style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0,
      background: "linear-gradient(180deg, var(--bg) 0%, var(--paper) 100px)" }}>
      {/* Hero */}
      <div style={{ padding: "32px 48px 24px", display: "grid", gridTemplateColumns: "1fr 320px", gap: 36, alignItems: "flex-start" }}>
        <div>
          <div className="mono" style={{ fontSize: 10, color: "var(--mute)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>Room preview · public</div>
          <h1 className="display" style={{ fontSize: 44, fontWeight: 600, letterSpacing: "-0.025em", margin: "0 0 10px", lineHeight: 1.04, display: "flex", alignItems: "baseline", gap: 12 }}>
            <span style={{ color: "var(--mute-2)", fontWeight: 400 }}>#</span>general
          </h1>
          <p style={{ fontSize: 15, color: "var(--ink-2)", lineHeight: 1.55, margin: "0 0 18px", maxWidth: 560 }}>
            Project-wide chatter for <b>shoreline / drift</b>. Plans, releases, philosophy, and the occasional photo of someone's cat. Read freely; speak by introducing yourself.
          </p>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            <span className="chip ghost mono">38 members</span>
            <span className="chip ghost mono">~14 msgs/day</span>
            <span className="chip ghost mono">CET-friendly</span>
            <span className="chip sage" style={{ fontSize: 10 }}><I name="check" size={10}/> code of conduct</span>
            <span className="chip terra" style={{ fontSize: 10 }}><I name="audit" size={10}/> receipted actions</span>
          </div>
        </div>
        <aside style={{ background: "var(--paper)", border: "1px solid var(--line)", borderRadius: 12, padding: 16 }}>
          <div className="display" style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--mute)", marginBottom: 10 }}>House rules</div>
          {[
            ["Be patient with newcomers", "every steward was new once."],
            ["No pings before noon UTC", "respect timezones."],
            ["Off-topic in #lounge", "keep #general work-shaped."],
            ["Receipts are public", "every mod action is signed."],
          ].map(([t, sub], i) => (
            <div key={i} style={{ padding: "8px 0", borderBottom: i < 3 ? "1px solid var(--line)" : "none" }}>
              <div style={{ fontSize: 12.5, fontWeight: 500 }}>· {t}</div>
              <div style={{ fontSize: 11, color: "var(--mute)", marginTop: 1 }}>{sub}</div>
            </div>
          ))}
          <button style={{ marginTop: 12, width: "100%", padding: "10px 14px", borderRadius: 8,
            background: "var(--ink)", color: "var(--bg)", fontSize: 13, fontWeight: 500,
            display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
            <I name="users" size={12}/> Introduce yourself & join
          </button>
          <button style={{ marginTop: 6, width: "100%", padding: "8px 14px", borderRadius: 8,
            border: "1px solid var(--line)", fontSize: 12, color: "var(--ink-2)" }}>
            Lurk for now
          </button>
        </aside>
      </div>
      {/* Recent (read-only preview) */}
      <div style={{ padding: "8px 26px 0", display: "flex", alignItems: "center", gap: 10 }}>
        <div className="display" style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--mute)" }}>Recent · last 24h</div>
        <div style={{ flex: 1, height: 1, background: "var(--line)" }}/>
        <span className="mono" style={{ fontSize: 10, color: "var(--mute)" }}>read-only preview</span>
      </div>
      <div style={{ flex: 1, overflow: "hidden", paddingTop: 4, position: "relative" }}>
        {MSG.daily.slice(0, 4).map((m, i) => <Message key={i} m={m}/>)}
        {/* Fade bottom */}
        <div style={{ position: "absolute", inset: "auto 0 0 0", height: 120,
          background: "linear-gradient(180deg, transparent, var(--bg) 70%)", pointerEvents: "none" }}/>
      </div>
      <div style={{ padding: "12px 22px 16px", textAlign: "center", borderTop: "1px solid var(--line)", background: "var(--bg-2)", fontSize: 12, color: "var(--mute)" }}>
        <I name="lock" size={11} style={{ verticalAlign: "-1px", marginRight: 6 }}/>
        Posting requires joining. <a className="lnk">Read the charter →</a>
      </div>
    </section>
  </div>
);
window.RoomV3 = RoomV3;
