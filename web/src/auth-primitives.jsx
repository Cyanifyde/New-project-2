// Cairn auth — shared primitives for all auth surfaces.
// Depends on primitives.jsx (Logo, I, Icons, Avatar, TrustChip, Sparkline).

// ---- Stage: full-page auth canvas with calm topographic background ----
const AuthStage = ({ children, theme = "light", flush }) => (
  <div className="cairn-app" data-theme={theme} style={{
    width: 1280, height: 900,
    background: "var(--bg)",
    position: "relative", overflow: "hidden",
    fontFamily: "var(--font-body)",
  }}>
    <AuthBackdrop />
    {/* top brand strip */}
    <header style={{
      position: "absolute", top: 0, left: 0, right: 0, zIndex: 2,
      padding: "22px 32px",
      display: "flex", alignItems: "center", justifyContent: "space-between",
    }}>
      <Logo size={22} />
      <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 12, color: "var(--mute)" }}>
        <span className="mono">cairn.is</span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
          <span style={{ width: 6, height: 6, borderRadius: 999, background: "var(--sage)" }} />
          all systems calm
        </span>
        <a className="lnk" style={{ fontSize: 12 }}>Help</a>
      </div>
    </header>
    {flush ? children : (
      <main style={{
        position: "absolute", inset: 0, paddingTop: 60,
        display: "flex", alignItems: "center", justifyContent: "center",
        zIndex: 1,
      }}>{children}</main>
    )}
    <AuthFooter />
  </div>
);

const AuthFooter = () => (
  <footer style={{
    position: "absolute", bottom: 0, left: 0, right: 0,
    padding: "16px 32px",
    display: "flex", alignItems: "center", justifyContent: "space-between",
    fontSize: 11, color: "var(--mute)", zIndex: 2,
  }}>
    <span className="mono">CAIRN · public commons since 2024</span>
    <div style={{ display: "flex", gap: 18 }}>
      <a className="lnk">Privacy</a>
      <a className="lnk">Security</a>
      <a className="lnk">Status</a>
    </div>
  </footer>
);

// ---- Topographic backdrop: contour rings + tiny dot grid ----
const AuthBackdrop = () => (
  <svg width="100%" height="100%" viewBox="0 0 1280 900" preserveAspectRatio="xMidYMid slice"
    style={{ position: "absolute", inset: 0, zIndex: 0 }}>
    <defs>
      <pattern id="auth-dots" width="22" height="22" patternUnits="userSpaceOnUse">
        <circle cx="1" cy="1" r="0.6" fill="var(--line-2)" opacity="0.5" />
      </pattern>
      <radialGradient id="auth-glow" cx="50%" cy="42%" r="55%">
        <stop offset="0%" stopColor="var(--terra)" stopOpacity="0.08" />
        <stop offset="100%" stopColor="var(--terra)" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width="1280" height="900" fill="url(#auth-dots)" />
    <rect width="1280" height="900" fill="url(#auth-glow)" />
    {/* topographic rings, off-center */}
    {[80,140,210,290,380,480].map((r,i)=>(
      <ellipse key={i} cx="640" cy="430" rx={r*1.6} ry={r*0.85}
        fill="none" stroke="var(--line)" strokeWidth="1"
        strokeDasharray={i===0?"0":"3 5"} opacity={0.5 - i*0.05}/>
    ))}
  </svg>
);

// ---- Auth Card (the main vessel) ----
const AuthCard = ({ width = 460, children, style }) => (
  <div style={{
    width, padding: "28px 28px 22px",
    background: "var(--paper)",
    border: "1px solid var(--line)",
    borderRadius: 18,
    boxShadow: "0 1px 0 var(--line-2), 0 24px 60px -32px rgba(60,40,20,.22), 0 8px 24px -16px rgba(60,40,20,.10)",
    position: "relative", zIndex: 1,
    ...style,
  }}>{children}</div>
);

// ---- Passkey big primary button (with key glyph + animated halo) ----
const PasskeyButton = ({ label = "Continue with passkey", sub = "Touch ID · Face ID · security key", animate = false }) => (
  <button style={{
    width: "100%", padding: "16px 18px",
    background: "var(--ink)", color: "var(--bg)",
    borderRadius: 14, position: "relative", overflow: "hidden",
    display: "flex", alignItems: "center", gap: 14,
    cursor: "pointer", textAlign: "left",
  }}>
    <span style={{
      width: 40, height: 40, borderRadius: 12,
      background: "color-mix(in oklab, var(--terra) 80%, var(--bg))",
      display: "inline-flex", alignItems: "center", justifyContent: "center",
      flex: "0 0 auto", position: "relative",
    }}>
      <KeyGlyph color="#fff" />
      {animate && (
        <span style={{
          position: "absolute", inset: -4, borderRadius: 16,
          border: "2px solid var(--terra)", animation: "pulse 1.6s ease-out infinite",
        }} />
      )}
    </span>
    <span style={{ flex: 1, minWidth: 0 }}>
      <span className="display" style={{ display: "block", fontSize: 15, fontWeight: 600, letterSpacing: "-0.012em" }}>{label}</span>
      <span style={{ display: "block", fontSize: 11, color: "color-mix(in oklab, var(--bg) 70%, var(--ink))", marginTop: 2 }}>{sub}</span>
    </span>
    <I name="arrow_right" size={16} sw={2} />
  </button>
);

const KeyGlyph = ({ color = "currentColor", size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="12" r="4" />
    <path d="M13 12h8M18 12v3M21 12v2" />
    <circle cx="9" cy="12" r="1.4" fill={color} />
  </svg>
);

// ---- Other-ways disclosure ----
const OtherWays = ({ items }) => (
  <details style={{ marginTop: 14 }}>
    <summary style={{
      cursor: "pointer", listStyle: "none",
      display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
      fontSize: 12, color: "var(--mute)", padding: "10px 0",
    }}>
      <span style={{ height: 1, flex: 1, background: "var(--line)" }} />
      <span>or use another way</span>
      <I name="chevron_d" size={11} />
      <span style={{ height: 1, flex: 1, background: "var(--line)" }} />
    </summary>
    <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 4 }}>
      {items.map(it => (
        <button key={it.label} style={{
          display: "flex", alignItems: "center", gap: 12,
          padding: "12px 14px", border: "1px solid var(--line)", borderRadius: 10,
          background: "var(--paper)", textAlign: "left",
        }}>
          <I name={it.icon} size={16} style={{ color: "var(--mute)" }} />
          <span style={{ flex: 1, fontSize: 13, fontWeight: 500 }}>{it.label}</span>
          <span style={{ fontSize: 11, color: "var(--mute)" }}>{it.sub}</span>
        </button>
      ))}
    </div>
  </details>
);

// ---- Open OtherWays variant (already expanded, for recovery flows) ----
const MethodList = ({ items, selected }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
    {items.map(it => {
      const sel = it.label === selected;
      return (
        <button key={it.label} style={{
          display: "grid", gridTemplateColumns: "40px 1fr auto", gap: 14, alignItems: "center",
          padding: "14px 16px",
          border: "1px solid " + (sel ? "var(--terra)" : "var(--line)"),
          background: sel ? "color-mix(in oklab, var(--terra) 6%, var(--paper))" : "var(--paper)",
          borderRadius: 12, textAlign: "left",
          boxShadow: sel ? "0 0 0 4px color-mix(in oklab, var(--terra) 12%, transparent)" : "none",
        }}>
          <span style={{
            width: 40, height: 40, borderRadius: 10, background: "var(--bg-3)",
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            color: sel ? "var(--terra-2)" : "var(--ink-2)",
          }}><I name={it.icon} size={18} /></span>
          <span style={{ minWidth: 0 }}>
            <span className="display" style={{ display: "block", fontSize: 14, fontWeight: 600, letterSpacing: "-0.01em" }}>{it.label}</span>
            <span style={{ display: "block", fontSize: 12, color: "var(--mute)", marginTop: 2 }}>{it.sub}</span>
          </span>
          {it.right ? <span style={{ fontSize: 11, color: "var(--mute)" }}>{it.right}</span> : <I name="arrow_right" size={14} style={{ color: "var(--mute)" }} />}
        </button>
      );
    })}
  </div>
);

// ---- Header strip inside auth card (eyebrow + title + subtitle) ----
const AuthHead = ({ eyebrow, title, sub, icon }) => (
  <div style={{ marginBottom: 22 }}>
    {icon && <div style={{ marginBottom: 14 }}>{icon}</div>}
    {eyebrow && <div className="mono" style={{ color: "var(--terra-2)", marginBottom: 8, fontSize: 10, letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 600 }}>{eyebrow}</div>}
    <h1 className="display" style={{ fontSize: 24, fontWeight: 600, letterSpacing: "-0.022em", margin: "0 0 8px", lineHeight: 1.2 }}>{title}</h1>
    {sub && <div style={{ fontSize: 13, color: "var(--mute)", lineHeight: 1.55 }}>{sub}</div>}
  </div>
);

// ---- Identity preview row (avatar + handle + verified) ----
const IdentityRow = ({ name = "Mira Okafor", handle = "@mira", email = "mira@meadow.dev" }) => (
  <div style={{
    display: "flex", alignItems: "center", gap: 12,
    padding: "12px 14px", border: "1px solid var(--line)", borderRadius: 12,
    background: "var(--bg-2)", marginBottom: 16,
  }}>
    <Avatar name={name} size={36} />
    <div style={{ flex: 1, minWidth: 0 }}>
      <div className="display" style={{ fontSize: 14, fontWeight: 600, letterSpacing: "-0.01em" }}>
        {name} <span className="mono" style={{ color: "var(--mute)", fontWeight: 400 }}>· {handle}</span>
      </div>
      <div style={{ fontSize: 11, color: "var(--mute)" }}>{email}</div>
    </div>
    <span className="chip sage"><I name="check" size={10} sw={3}/> verified</span>
  </div>
);

// ---- Security receipt panel (right side dense audit) ----
const ReceiptPanel = ({ title = "Security receipt", entries, signature, status, footer }) => (
  <aside style={{
    width: 360, padding: "24px 22px",
    background: "var(--bg-2)",
    border: "1px solid var(--line)",
    borderRadius: 18,
    boxShadow: "0 1px 0 var(--line-2)",
    fontSize: 12, color: "var(--ink-2)",
    position: "relative",
  }}>
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
      <div className="display" style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--mute)" }}>{title}</div>
      {status}
    </div>
    <div style={{ display: "flex", flexDirection: "column" }}>
      {entries.map((e, i) => (
        <div key={i} style={{ display: "grid", gridTemplateColumns: "16px 1fr", gap: 12, paddingBottom: 14, position: "relative" }}>
          {/* timeline rail */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <span style={{
              width: 9, height: 9, borderRadius: 999,
              background: e.done ? "var(--sage)" : (e.now ? "var(--terra)" : "var(--line-2)"),
              boxShadow: e.now ? "0 0 0 4px color-mix(in oklab, var(--terra) 18%, transparent)" : "none",
              marginTop: 4,
            }} />
            {i < entries.length - 1 && <span style={{ flex: 1, width: 1, background: "var(--line)", marginTop: 4 }} />}
          </div>
          <div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
              <span className="display" style={{ fontSize: 12, fontWeight: 600, color: e.now ? "var(--terra-2)" : "var(--ink)" }}>{e.label}</span>
              <span className="mono" style={{ color: "var(--mute)", marginLeft: "auto", fontSize: 10 }}>{e.time}</span>
            </div>
            {e.detail && <div style={{ fontSize: 11, color: "var(--mute)", marginTop: 2, lineHeight: 1.5 }}>{e.detail}</div>}
            {e.chips && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginTop: 6 }}>
                {e.chips.map((c, ci) => <span key={ci} className="chip ghost mono" style={{ fontSize: 10 }}>{c}</span>)}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>

    {signature && (
      <div style={{
        marginTop: 12, padding: 12, borderRadius: 10,
        background: "var(--paper)", border: "1px dashed var(--line-2)",
      }}>
        <div className="mono" style={{ fontSize: 9, color: "var(--mute)", marginBottom: 4 }}>SIGNED · ED25519</div>
        <code className="mono" style={{ fontSize: 10, color: "var(--ink-2)", wordBreak: "break-all", lineHeight: 1.5, display: "block" }}>{signature}</code>
      </div>
    )}

    {footer}
  </aside>
);

// ---- Risk callout (AI-explained) ----
const RiskCallout = ({ level = "elevated", title, body, factors }) => {
  const levels = {
    low:    { color: "var(--sage)", label: "Low risk" },
    elevated: { color: "var(--gold)", label: "Elevated risk" },
    high:   { color: "var(--terra-2)", label: "High risk" },
  };
  const L = levels[level];
  return (
    <div style={{
      padding: 14,
      border: "1px solid color-mix(in oklab, " + L.color + " 35%, var(--line))",
      background: "color-mix(in oklab, " + L.color + " 5%, var(--paper))",
      borderRadius: 12,
      display: "grid", gridTemplateColumns: "auto 1fr", gap: 12,
    }}>
      <span style={{
        width: 32, height: 32, borderRadius: 8,
        background: "color-mix(in oklab, " + L.color + " 18%, var(--paper))",
        color: L.color,
        display: "inline-flex", alignItems: "center", justifyContent: "center",
        flex: "0 0 auto",
      }}><I name="sparkles" size={15} /></span>
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
          <span className="display" style={{ fontSize: 12, fontWeight: 700, color: L.color, textTransform: "uppercase", letterSpacing: "0.06em" }}>{L.label}</span>
          <span className="mono" style={{ fontSize: 10, color: "var(--mute)" }}>cairn / risk · ai-explained</span>
        </div>
        <div className="display" style={{ fontSize: 14, fontWeight: 600, color: "var(--ink)", marginBottom: 4, letterSpacing: "-0.01em" }}>{title}</div>
        <div style={{ fontSize: 12, color: "var(--ink-2)", lineHeight: 1.55 }}>{body}</div>
        {factors && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginTop: 8 }}>
            {factors.map((f, i) => <span key={i} className="chip">{f}</span>)}
          </div>
        )}
      </div>
    </div>
  );
};

// ---- Key + biometric ceremony glyph (animated for hero) ----
const PasskeyCeremony = ({ size = 88 }) => (
  <div style={{
    width: size, height: size, position: "relative",
    display: "inline-flex", alignItems: "center", justifyContent: "center",
  }}>
    <svg width={size} height={size} viewBox="0 0 96 96" fill="none">
      {/* concentric pulse rings */}
      {[28, 38, 48].map((r, i) => (
        <circle key={i} cx="48" cy="48" r={r}
          stroke="var(--terra)" strokeWidth="1" fill="none"
          opacity={0.18 - i * 0.05} />
      ))}
      {/* orbit ring */}
      <circle cx="48" cy="48" r="22" stroke="var(--ink)" strokeWidth="1.4" fill="var(--paper)" />
      {/* fingerprint arcs */}
      <g stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" fill="none">
        <path d="M40 52 q0 -8 8 -8 q8 0 8 8" />
        <path d="M37 56 q0 -12 11 -12 q11 0 11 12" />
        <path d="M43 49 q0 -4 5 -4 q5 0 5 4 v3" />
        <path d="M48 45 v8" />
      </g>
      {/* terra spark dot */}
      <circle cx="69" cy="32" r="3.5" fill="var(--terra)" />
      <circle cx="69" cy="32" r="6" fill="var(--terra)" opacity="0.18" />
    </svg>
  </div>
);

// ---- Lock glyph (used by session warn / step-up icon header) ----
const LockGlyph = ({ size = 56, locked = true }) => (
  <div style={{
    width: size, height: size, borderRadius: 16,
    background: "color-mix(in oklab, var(--terra) 12%, var(--paper))",
    border: "1px solid color-mix(in oklab, var(--terra) 30%, var(--line))",
    display: "inline-flex", alignItems: "center", justifyContent: "center",
    color: "var(--terra-2)",
  }}>
    <I name={locked ? "lock" : "shield"} size={size * 0.42} sw={1.6} />
  </div>
);

// ---- Map pin (for new-device location) ----
const MiniMap = ({ city = "Lisbon, PT", coord = [0.62, 0.55], home = [0.34, 0.42], width = 320, height = 160 }) => {
  // schematic world: horizontal hairlines + curved continents abstracted as rounded shapes
  return (
    <div style={{
      width, height, position: "relative", borderRadius: 12,
      background: "var(--bg-2)", border: "1px solid var(--line)", overflow: "hidden",
    }}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ position: "absolute", inset: 0 }}>
        {/* lat lines */}
        {[0.25, 0.5, 0.75].map((y, i) => (
          <line key={i} x1="0" y1={y * height} x2={width} y2={y * height} stroke="var(--line)" strokeDasharray="2 6" />
        ))}
        {/* lon lines */}
        {[0.2, 0.4, 0.6, 0.8].map((x, i) => (
          <line key={i} x1={x * width} y1="0" x2={x * width} y2={height} stroke="var(--line)" strokeDasharray="2 6" />
        ))}
        {/* abstract landmasses */}
        <g fill="color-mix(in oklab, var(--sage) 18%, var(--paper))" stroke="var(--line)">
          <path d="M30 50 Q 60 30 100 40 T 170 60 Q 180 90 140 100 T 60 110 Q 20 90 30 50 Z" />
          <path d="M180 30 Q 220 20 250 35 T 300 50 Q 310 80 270 90 T 200 80 Q 175 60 180 30 Z" />
          <path d="M60 130 Q 90 120 120 130 T 170 140 Q 165 150 130 150 T 60 145 Z" />
        </g>
        {/* arc home -> new */}
        <path d={`M ${home[0]*width} ${home[1]*height} Q ${(home[0]+coord[0])/2*width} ${Math.min(home[1],coord[1])*height-30} ${coord[0]*width} ${coord[1]*height}`}
          stroke="var(--terra)" strokeWidth="1.4" fill="none" strokeDasharray="4 4" />
        {/* home pin */}
        <circle cx={home[0]*width} cy={home[1]*height} r="3.5" fill="var(--mute-2)" />
        <circle cx={home[0]*width} cy={home[1]*height} r="8" fill="var(--mute-2)" opacity="0.18" />
        {/* new pin */}
        <circle cx={coord[0]*width} cy={coord[1]*height} r="5" fill="var(--terra)" />
        <circle cx={coord[0]*width} cy={coord[1]*height} r="11" fill="var(--terra)" opacity="0.22" />
      </svg>
      <div style={{
        position: "absolute", left: 10, bottom: 10,
        padding: "5px 10px", background: "var(--paper)", border: "1px solid var(--line)",
        borderRadius: 999, fontSize: 11, fontWeight: 600, display: "flex", alignItems: "center", gap: 6,
      }}>
        <I name="map" size={11} style={{ color: "var(--terra)" }} />
        {city}
      </div>
      <div style={{
        position: "absolute", right: 10, top: 10,
        fontSize: 10, color: "var(--mute)", fontFamily: "var(--font-mono)",
      }}>38.72°N · 9.13°W</div>
    </div>
  );
};

// ---- pulse keyframes (one-time injection) ----
if (typeof document !== "undefined" && !document.getElementById("auth-anim")) {
  const s = document.createElement("style");
  s.id = "auth-anim";
  s.textContent = `
    @keyframes pulse {
      0%   { transform: scale(1); opacity: 0.7; }
      100% { transform: scale(1.4); opacity: 0; }
    }
    @keyframes slowPulse {
      0%, 100% { opacity: 0.18; transform: scale(1); }
      50% { opacity: 0.32; transform: scale(1.04); }
    }
  `;
  document.head.appendChild(s);
}

// ---- TimeLockBar — countdown for time-locked actions ----
const TimeLockBar = ({ progress = 0.32, hours = 16, label = "Time-locked · cancel anytime" }) => (
  <div style={{
    padding: 14, border: "1px solid var(--line-2)", borderRadius: 12,
    background: "var(--bg-2)",
  }}>
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
      <I name="clock" size={14} style={{ color: "var(--mute)" }} />
      <span className="display" style={{ fontSize: 12, fontWeight: 600 }}>{label}</span>
      <span style={{ marginLeft: "auto" }} className="tnum mono">{hours}h remaining</span>
    </div>
    <div style={{ height: 6, background: "var(--bg-3)", borderRadius: 999, overflow: "hidden", position: "relative" }}>
      <div style={{
        position: "absolute", inset: 0, width: (progress*100)+"%",
        background: "repeating-linear-gradient(135deg, var(--terra) 0 6px, color-mix(in oklab, var(--terra) 70%, var(--paper)) 6px 12px)",
        borderRadius: 999,
      }} />
    </div>
    <div className="mono" style={{ fontSize: 10, color: "var(--mute)", display: "flex", justifyContent: "space-between", marginTop: 6 }}>
      <span>requested · 8h ago</span><span>executes · tomorrow 09:24</span>
    </div>
  </div>
);

// ---- QuorumStrip — co-approval avatars ----
const QuorumStrip = ({ approvals }) => (
  <div style={{
    display: "flex", alignItems: "center", gap: 14,
    padding: 14, border: "1px solid var(--line)", borderRadius: 12, background: "var(--paper)",
  }}>
    <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <span className="display" style={{ fontSize: 12, fontWeight: 600 }}>Quorum required</span>
      <span style={{ fontSize: 11, color: "var(--mute)" }}>2 of 3 admins must co-sign</span>
    </div>
    <div style={{ flex: 1 }} />
    <div style={{ display: "flex" }}>
      {approvals.map((a, i) => (
        <div key={i} style={{
          marginLeft: i === 0 ? 0 : -10,
          position: "relative", border: "2px solid var(--paper)", borderRadius: 999,
        }}>
          <Avatar name={a.name} size={32} />
          <span style={{
            position: "absolute", bottom: -2, right: -2,
            width: 14, height: 14, borderRadius: 999, border: "2px solid var(--paper)",
            background: a.state === "ok" ? "var(--sage)" : a.state === "wait" ? "var(--gold)" : "var(--mute-2)",
            display: "inline-flex", alignItems: "center", justifyContent: "center",
          }}>
            {a.state === "ok" && <I name="check" size={7} sw={4} style={{ color: "#fff" }} />}
            {a.state === "wait" && <I name="clock" size={7} sw={3} style={{ color: "#fff" }} />}
          </span>
        </div>
      ))}
    </div>
  </div>
);

window.AuthStage = AuthStage;
window.AuthCard = AuthCard;
window.AuthHead = AuthHead;
window.PasskeyButton = PasskeyButton;
window.PasskeyCeremony = PasskeyCeremony;
window.OtherWays = OtherWays;
window.MethodList = MethodList;
window.IdentityRow = IdentityRow;
window.ReceiptPanel = ReceiptPanel;
window.RiskCallout = RiskCallout;
window.LockGlyph = LockGlyph;
window.MiniMap = MiniMap;
window.TimeLockBar = TimeLockBar;
window.QuorumStrip = QuorumStrip;
window.KeyGlyph = KeyGlyph;
