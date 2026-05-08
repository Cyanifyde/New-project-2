// V5 — Inbox zero ceremony (the "done" state)
const InboxV5 = () => (
  <InboxShell active="done" searchValue="bucket:now is:open">
    <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 60px", textAlign: "center" }}>
      {/* Stack of stones glyph (a real cairn) */}
      <svg width="120" height="120" viewBox="0 0 120 120" style={{ marginBottom: 22 }}>
        <ellipse cx="60" cy="100" rx="40" ry="4" fill="var(--ink)" opacity="0.08"/>
        <path d="M28 96 Q28 76 60 76 Q92 76 92 96 Z" fill="var(--terra)"/>
        <path d="M36 76 Q36 56 60 56 Q84 56 84 76 Z" fill="var(--sage)"/>
        <path d="M44 56 Q44 38 60 38 Q76 38 76 56 Z" fill="var(--ink)"/>
        <path d="M52 38 Q52 26 60 26 Q68 26 68 38 Z" fill="var(--terra)" opacity="0.5"/>
        {/* sparkle */}
        <circle cx="92" cy="32" r="3" fill="var(--gold)"/>
        <circle cx="98" cy="38" r="1.6" fill="var(--gold)" opacity="0.7"/>
        <circle cx="86" cy="42" r="1.4" fill="var(--gold)" opacity="0.5"/>
      </svg>

      <div className="mono" style={{ color: "var(--terra-2)", marginBottom: 8, fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 600 }}>inbox · zero</div>
      <h1 className="display" style={{ fontSize: 36, fontWeight: 600, letterSpacing: "-0.025em", margin: "0 0 10px", lineHeight: 1.15 }}>
        Cairn built. Nothing's blocking your team.
      </h1>
      <p style={{ fontSize: 14, color: "var(--mute)", margin: "0 0 24px", maxWidth: 480, lineHeight: 1.55 }}>
        You triaged <b style={{ color: "var(--ink-2)" }}>12 items in 4m 12s</b> this morning. Take a walk, ship something small, or skim what's coming.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, width: "100%", maxWidth: 720, marginBottom: 24 }}>
        {[
          { l: "Items cleared", v: "12", sub: "this morning" },
          { l: "Time to inbox-zero", v: "4m 12s", sub: "vs 8m median" },
          { l: "Streak", v: "6 days", sub: "personal best · 9d" },
        ].map(s => (
          <div key={s.l} style={{ padding: 18, background: "var(--paper)", border: "1px solid var(--line)", borderRadius: 12, textAlign: "left" }}>
            <div className="display" style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--mute)", marginBottom: 8 }}>{s.l}</div>
            <div className="display tnum" style={{ fontSize: 26, fontWeight: 600, letterSpacing: "-0.025em", lineHeight: 1, marginBottom: 4 }}>{s.v}</div>
            <div style={{ fontSize: 11, color: "var(--mute)" }}>{s.sub}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: 10 }}>
        <ActionBtn primary style={{ padding: "10px 14px" }}><I name="bookmark" size={11}/> Open Trails (3 new)</ActionBtn>
        <ActionBtn style={{ padding: "10px 14px" }}><I name="moon" size={11}/> Snooze inbox till tomorrow</ActionBtn>
        <ActionBtn style={{ padding: "10px 14px" }}><I name="audit" size={11}/> See cleared receipt</ActionBtn>
      </div>

      {/* Coming up later band */}
      <div style={{ marginTop: 40, width: "100%", maxWidth: 760, padding: 18, background: "var(--bg-2)", border: "1px solid var(--line)", borderRadius: 12, textAlign: "left" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
          <I name="clock" size={13} style={{ color: "var(--mute)" }}/>
          <span className="display" style={{ fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--mute)" }}>Returning later today</span>
        </div>
        {[
          { kind:"governance", t:"Co-sign · transfer drift to @meadow-collective", time:"in 16h" },
          { kind:"trail", t:"Trail digest · audited rust auth libraries", time:"06:00 tomorrow" },
        ].map((it,i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "8px 0", borderTop: i ? "1px solid var(--line)" : "none" }}>
            <KindBadge kind={it.kind} mini/>
            <span style={{ flex: 1, fontSize: 13 }}>{it.t}</span>
            <span className="mono" style={{ fontSize: 11, color: "var(--mute)" }}>{it.time}</span>
          </div>
        ))}
      </div>
    </div>
  </InboxShell>
);

window.InboxV5 = InboxV5;
