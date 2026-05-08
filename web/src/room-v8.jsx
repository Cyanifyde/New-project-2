// V8 — Novel: River metaphor. Messages flow on multiple lanes (topics), threads
// branch off as tributaries. Time runs left to right; presence as fish along the bank.
const RoomV8 = () => {
  const lanes = [
    { name: "release",  color: "var(--terra)",   y: 60,
      msgs: [
        { x: 60,  who: "Mira",  t: "09:14", text: "v0.18.2 out", icon: "pkg" },
        { x: 200, who: "@releaser", t: "09:22", text: "published", icon: "audit", agent: true, receipt: "9LX1" },
        { x: 360, who: "Devi",  t: "10:24", text: "queue v0.18.3", icon: "spark" },
        { x: 540, who: "@releaser", t: "10:25", text: "queued · 1/2 sigs", icon: "clock", agent: true, hot: true },
      ],
    },
    { name: "auth",      color: "var(--sage)",  y: 150,
      msgs: [
        { x: 80,  who: "Jonas", t: "09:42", text: "branch passkey-rotation", icon: "fork" },
        { x: 220, who: "Mira",  t: "09:48", text: "→ #auth/passkey-rotation", icon: "arrow_right", thread: "passkey-rotation" },
      ],
      branch: { fromX: 220, toY: 250, label: "passkey-rotation · 6 msgs · resolving →", color: "var(--sage)" },
    },
    { name: "tooling",   color: "var(--sky)",   y: 350,
      msgs: [
        { x: 120, who: "Amir", t: "09:31", text: "expose drift::clock #406", icon: "code" },
        { x: 320, who: "Lina", t: "10:12", text: "+1 for tilelab", icon: "star" },
        { x: 480, who: "Devi", t: "10:24", text: "ship in 0.18.3", icon: "check" },
      ],
    },
    { name: "audit",     color: "var(--plum)", y: 440,
      msgs: [
        { x: 140, who: "@auditor", t: "09:55", text: "scheduled audit · clean", icon: "audit", agent: true, receipt: "R44L" },
      ],
    },
  ];

  const W = 700, H = 540;
  return (
    <div className="cairn-app" style={{ width: 1280, height: 880, background: "var(--bg)", display: "flex" }}>
      <ChannelSidebar/>
      <section style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <RoomHeader topic="River view · messages flow as lanes by topic · novel" ext={
          <ActionBtn><I name="layers" size={10}/> List view</ActionBtn>
        }/>
        <div style={{ padding: "12px 22px", borderBottom: "1px solid var(--line)", display: "flex", alignItems: "center", gap: 14 }}>
          {lanes.map(l => (
            <span key={l.name} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11 }}>
              <span style={{ width: 14, height: 3, borderRadius: 2, background: l.color }}/>
              <span className="mono">{l.name}</span>
            </span>
          ))}
          <span style={{ flex: 1 }}/>
          <span className="mono" style={{ fontSize: 10, color: "var(--mute)" }}>← 09:00 ··· 11:00 →</span>
        </div>
        <div style={{ flex: 1, position: "relative", overflow: "hidden", padding: "20px 22px" }}>
          <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ display: "block", width: "100%", height: "auto", maxHeight: "100%" }}>
            {/* time axis */}
            <line x1="0" y1="510" x2={W} y2="510" stroke="var(--line)" strokeWidth="1" strokeDasharray="2,4"/>
            {[0,1,2,3,4].map(i => (
              <g key={i} transform={`translate(${i * (W/4)},510)`}>
                <line y1="-4" y2="4" stroke="var(--mute-2)"/>
                <text y="20" fontSize="9" fill="var(--mute)" fontFamily="var(--font-mono)" textAnchor="middle">
                  {["09:00","09:30","10:00","10:30","11:00"][i]}
                </text>
              </g>
            ))}
            {/* lane spines (rivers) */}
            {lanes.map((l, li) => (
              <g key={li}>
                <path d={riverPath(l.y, W)} stroke={l.color} strokeWidth="3" fill="none" opacity="0.25"/>
                <path d={riverPath(l.y, W)} stroke={l.color} strokeWidth="1.4" fill="none"/>
                <text x={4} y={l.y - 8} fontSize="10" fontFamily="var(--font-mono)" fill={l.color} fontWeight="600">#{l.name}</text>
                {l.branch && (
                  <g>
                    <path d={`M ${l.branch.fromX} ${l.y + 4} Q ${l.branch.fromX + 30} ${(l.y + l.branch.toY)/2}, ${l.branch.fromX + 80} ${l.branch.toY}`}
                      stroke={l.branch.color} strokeWidth="1.2" fill="none" strokeDasharray="3,3"/>
                    <text x={l.branch.fromX + 86} y={l.branch.toY + 4} fontSize="10" fontFamily="var(--font-mono)" fill={l.branch.color}>
                      ↳ {l.branch.label}
                    </text>
                  </g>
                )}
              </g>
            ))}
          </svg>
          {/* messages overlaid as cards on the rivers */}
          <div style={{ position: "absolute", inset: "20px 22px" }}>
            {lanes.flatMap((l, li) => l.msgs.map((m, mi) => (
              <RiverPill key={li + "-" + mi}
                x={(m.x / W) * 100} y={l.y - 14} who={m.who} t={m.t}
                text={m.text} icon={m.icon} color={l.color}
                agent={m.agent} receipt={m.receipt} hot={m.hot}/>
            )))}
          </div>
          {/* presence — fish along the banks */}
          <div style={{ position: "absolute", left: 22, right: 22, top: 30, display: "flex", gap: 8 }}>
            {[
              { n: "Mira", in: "release" }, { n: "Devi", in: "release" }, { n: "Jonas", in: "auth" },
              { n: "Amir", in: "tooling" }, { n: "Lina", in: "tooling" }, { n: "@releaser", agent: true, in: "release" },
            ].map((p, i) => (
              <span key={i} title={p.n + " · " + p.in} style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
                {p.agent ? <AgentBadge name={p.n}/> : <Avatar name={p.n} size={20}/>}
                <span className="mono" style={{ fontSize: 8, color: "var(--mute)" }}>{p.in}</span>
              </span>
            ))}
            <span style={{ flex: 1 }}/>
            <span className="mono" style={{ fontSize: 10, color: "var(--mute)" }}>swimming · 6 here</span>
          </div>
        </div>
        <Composer placeholder="Drop a stone in the river…"/>
      </section>
    </div>
  );
};

const riverPath = (y, w) => {
  // gentle wave
  return `M 0 ${y} Q ${w*0.25} ${y - 8}, ${w*0.5} ${y} T ${w} ${y}`;
};

const RiverPill = ({ x, y, who, t, text, icon, color, agent, receipt, hot }) => (
  <div style={{ position: "absolute", left: `calc(${x}% - 12px)`, top: y, transform: "translateY(-100%)",
    minWidth: 0 }}>
    <div style={{ background: "var(--paper)", border: "1px solid " + color, borderRadius: 8,
      padding: "5px 9px", fontSize: 11, lineHeight: 1.3,
      display: "flex", alignItems: "center", gap: 6, whiteSpace: "nowrap",
      boxShadow: "0 2px 6px -3px rgba(60,40,20,0.15)",
      animation: hot ? "pulse 1.6s ease-out infinite" : "none" }}>
      <I name={icon} size={10} style={{ color: color }}/>
      <span style={{ fontWeight: 600 }}>{who}</span>
      <span style={{ color: "var(--mute)" }}>· {text}</span>
      {receipt && <span className="mono" style={{ color: color, fontSize: 9 }}>R·{receipt}</span>}
      {agent && <span className="chip terra" style={{ fontSize: 8, padding: "0 4px", lineHeight: 1.2 }}>agent</span>}
    </div>
    {/* ripple/mooring line */}
    <div style={{ position: "absolute", left: 14, top: "100%", width: 1, height: 14, background: color, opacity: 0.5 }}/>
    <div style={{ position: "absolute", left: 11, top: "calc(100% + 12px)", width: 7, height: 7, borderRadius: 999, background: color }}/>
    <span className="mono" style={{ position: "absolute", left: 22, top: "calc(100% + 11px)", fontSize: 9, color: "var(--mute)" }}>{t}</span>
  </div>
);

window.RoomV8 = RoomV8;
