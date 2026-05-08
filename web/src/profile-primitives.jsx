// Profile primitives — passport-style identity components.
// Cairn-glyph identicon (deterministic from pubkey), score bars, risk badges,
// verified link rows, key status, receipts ribbon, trust timeline.

// ---------- IDENTICON ----------
// Deterministic cairn-stack identicon from a string seed (pubkey or handle).
const seedHash = (s) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};
const seedRand = (h) => {
  let s = h || 1;
  return () => {
    s = Math.imul(s ^ (s >>> 15), 2246822507);
    s = Math.imul(s ^ (s >>> 13), 3266489909);
    return ((s ^ (s >>> 16)) >>> 0) / 4294967296;
  };
};

const PALETTES = [
  ["var(--terra)", "var(--sage)", "var(--ink)"],
  ["var(--ink)", "var(--terra)", "var(--gold)"],
  ["var(--sage)", "var(--ink)", "var(--terra)"],
  ["var(--terra-2)", "var(--sky)", "var(--ink)"],
  ["var(--gold)", "var(--terra)", "var(--ink)"],
  ["var(--plum)", "var(--terra)", "var(--sage)"],
];

const Identicon = ({ seed = "@anon", size = 96, frame = true }) => {
  const h = seedHash(seed);
  const rnd = seedRand(h);
  const pal = PALETTES[h % PALETTES.length];
  const stones = 3 + (h % 3); // 3..5 stones
  const stack = [];
  let baseW = 0.7 + rnd() * 0.15; // top-of-stack starting width fraction
  for (let i = 0; i < stones; i++) {
    const w = baseW - i * (0.1 + rnd() * 0.06);
    const skew = (rnd() - 0.5) * 0.1;
    stack.push({ w: Math.max(0.18, w), skew, color: pal[i % pal.length] });
  }
  // bottom-up
  stack.reverse();
  const stoneH = 0.78 / stones;
  return (
    <div style={{
      width: size, height: size,
      borderRadius: frame ? 16 : 0,
      background: frame ? "color-mix(in oklab, " + pal[0] + " 6%, var(--paper))" : "transparent",
      border: frame ? "1px solid color-mix(in oklab, " + pal[0] + " 25%, var(--line))" : "none",
      position: "relative", overflow: "hidden", flex: "0 0 auto",
    }}>
      <svg width={size} height={size} viewBox="0 0 100 100">
        {/* ground shadow */}
        <ellipse cx="50" cy="92" rx="34" ry="2.5" fill={pal[2]} opacity="0.12"/>
        {stack.map((s, i) => {
          const yTop = 90 - (i + 1) * (stoneH * 100);
          const yBot = 90 - i * (stoneH * 100);
          const halfW = s.w * 50;
          const cx = 50 + s.skew * 12;
          return (
            <path key={i}
              d={`M ${cx - halfW} ${yBot} Q ${cx - halfW} ${yTop} ${cx} ${yTop} Q ${cx + halfW} ${yTop} ${cx + halfW} ${yBot} Z`}
              fill={s.color}/>
          );
        })}
        {/* tiny highlight */}
        <circle cx={36 + (h % 20)} cy={20 + (h % 10)} r="1.6" fill={pal[1]} opacity="0.6"/>
      </svg>
    </div>
  );
};

// ---------- KEY FINGERPRINT (mono, grouped) ----------
const Fingerprint = ({ value = "ed25519 7Q3F LXXR 9MPK 4U2A B2N1 8H6S K8E0", muted }) => (
  <span className="mono" style={{ fontSize: 11, color: muted ? "var(--mute)" : "var(--ink-2)", letterSpacing: "0.02em" }}>{value}</span>
);

// ---------- VERIFIED LINK ROW ----------
const VerifiedLink = ({ icon = "globe", label, url, status = "verified", date }) => {
  const ok = status === "verified";
  const pending = status === "pending";
  return (
    <div style={{
      display: "grid", gridTemplateColumns: "20px 1fr auto auto", gap: 10,
      alignItems: "center", padding: "8px 0",
      borderBottom: "1px solid var(--line)",
    }}>
      <I name={icon} size={13} style={{ color: "var(--mute)" }}/>
      <div style={{ minWidth: 0 }}>
        <div className="display" style={{ fontSize: 12, fontWeight: 600, lineHeight: 1.2 }}>{label}</div>
        <code className="mono" style={{ fontSize: 10.5, color: "var(--mute)" }}>{url}</code>
      </div>
      <span style={{
        display: "inline-flex", alignItems: "center", gap: 4,
        padding: "2px 7px", borderRadius: 6,
        background: ok ? "color-mix(in oklab, var(--sage) 12%, var(--paper))"
                  : pending ? "color-mix(in oklab, var(--gold) 12%, var(--paper))"
                  : "var(--bg-2)",
        color: ok ? "var(--sage-2)" : pending ? "var(--gold)" : "var(--mute)",
        border: "1px solid color-mix(in oklab, " + (ok ? "var(--sage)" : pending ? "var(--gold)" : "var(--line-2)") + " 25%, var(--line))",
        fontSize: 10, fontWeight: 600, fontFamily: "var(--font-mono)",
        textTransform: "uppercase", letterSpacing: "0.06em",
      }}>
        <I name={ok ? "check" : pending ? "clock" : "x"} size={9} sw={2.5}/>
        {status}
      </span>
      <span className="mono" style={{ fontSize: 10, color: "var(--mute)" }}>{date}</span>
    </div>
  );
};

// ---------- SCORE BAR ----------
const ScoreBar = ({ label, value, max = 100, sub, color = "var(--terra)" }) => (
  <div style={{ padding: "8px 0", borderBottom: "1px solid var(--line)" }}>
    <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 5 }}>
      <span style={{ fontSize: 12, fontWeight: 600, color: "var(--ink-2)" }}>{label}</span>
      <span className="mono tnum" style={{ fontSize: 11, color: "var(--ink)", marginLeft: "auto" }}>{value}<span style={{ color: "var(--mute)" }}> / {max}</span></span>
    </div>
    <div style={{ height: 4, borderRadius: 2, background: "var(--bg-3)", overflow: "hidden" }}>
      <div style={{ width: (value / max) * 100 + "%", height: "100%", background: color, borderRadius: 2 }}/>
    </div>
    {sub && <div style={{ fontSize: 10.5, color: "var(--mute)", marginTop: 4 }}>{sub}</div>}
  </div>
);

// ---------- RISK TIER BADGE ----------
const RiskTier = ({ tier = "low", reason }) => {
  const cfg = {
    low:    { color: "var(--sage)",  label: "low risk",     icon: "check" },
    med:    { color: "var(--gold)",  label: "medium risk",  icon: "flag" },
    high:   { color: "var(--terra)", label: "high risk",    icon: "shield" },
    extreme:{ color: "var(--terra-2)", label: "extreme risk", icon: "x" },
    new:    { color: "var(--sky)",   label: "new identity", icon: "sparkles" },
  }[tier];
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 6,
      padding: "5px 9px", borderRadius: 7,
      background: "color-mix(in oklab, " + cfg.color + " 12%, var(--paper))",
      color: cfg.color,
      border: "1px solid color-mix(in oklab, " + cfg.color + " 30%, var(--line))",
      fontSize: 11, fontWeight: 600, fontFamily: "var(--font-mono)",
      textTransform: "uppercase", letterSpacing: "0.06em",
    }} title={reason}>
      <I name={cfg.icon} size={10} sw={2.5}/>
      {cfg.label}
    </span>
  );
};

// ---------- RECEIPTS RIBBON (live-feed ticker) ----------
const ReceiptsRibbon = ({ receipts = [] }) => (
  <div style={{
    display: "flex", alignItems: "center", gap: 0,
    padding: "8px 0",
    overflow: "hidden",
    borderTop: "1px solid var(--line)",
    borderBottom: "1px solid var(--line)",
  }}>
    <span className="mono" style={{ flex: "0 0 auto", padding: "0 14px",
      fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em",
      color: "var(--terra-2)",
      borderRight: "1px solid var(--line)",
    }}>● live receipts</span>
    <div style={{ flex: 1, overflow: "hidden", display: "flex", gap: 22, padding: "0 14px", whiteSpace: "nowrap" }}>
      {receipts.map((r, i) => (
        <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 11 }}>
          <span style={{ width: 5, height: 5, borderRadius: 999, background: r.color || "var(--mute-2)" }}/>
          <span className="mono" style={{ color: "var(--mute)" }}>{r.t}</span>
          <span style={{ color: "var(--ink-2)" }}>{r.what}</span>
          <code className="mono" style={{ color: "var(--mute)", fontSize: 10 }}>{r.hash}</code>
        </span>
      ))}
    </div>
  </div>
);

// ---------- TRUST TIMELINE ----------
// Horizontal track with key events (key rotation, vouches, sanctions, milestones).
const TrustTimeline = ({ events = [], range = "2022 → 2026" }) => {
  const total = events.length;
  return (
    <div>
      <div style={{ position: "relative", height: 60, padding: "20px 0" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 30, height: 1, background: "var(--line-2)" }}/>
        {events.map((e, i) => {
          const x = ((e.x ?? (i / Math.max(1, total - 1))) * 100) + "%";
          const cfg = {
            key:    { color: "var(--ink)",    icon: "lock"     },
            vouch:  { color: "var(--sage)",   icon: "users"    },
            sanction:{color: "var(--terra-2)",icon: "flag"     },
            milestone:{color:"var(--gold)",   icon: "star"     },
            join:   { color: "var(--sky)",    icon: "plus"     },
            audit:  { color: "var(--plum)",   icon: "audit"    },
          }[e.type] || { color: "var(--mute)", icon: "circle" };
          return (
            <div key={i} style={{
              position: "absolute", left: x, top: 30, transform: "translate(-50%,-50%)",
              display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
            }}>
              <span style={{
                width: 18, height: 18, borderRadius: 999,
                background: cfg.color, color: "#fff",
                display: "inline-flex", alignItems: "center", justifyContent: "center",
                border: "2px solid var(--paper)",
              }}><I name={cfg.icon} size={9} sw={2.5}/></span>
              <span className="mono" style={{ fontSize: 9, color: "var(--mute)", whiteSpace: "nowrap",
                position: "absolute", top: 22 }}>{e.label}</span>
            </div>
          );
        })}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "var(--mute)", fontFamily: "var(--font-mono)", marginTop: 14 }}>
        <span>{range.split(" → ")[0]}</span>
        <span>{range.split(" → ")[1]}</span>
      </div>
    </div>
  );
};

// ---------- PASSPORT HEADER STRIP (the formal "issuing authority" bar) ----------
const PassportHeader = ({ kind = "Human contributor", docNo = "C-7Q3FX-LXXR9", issued = "2024-03-12", revoked, mrz }) => (
  <div style={{
    padding: "10px 24px",
    background: "var(--ink)",
    color: "var(--bg)",
    display: "grid", gridTemplateColumns: "auto auto 1fr auto auto", gap: 32, alignItems: "center",
    fontFamily: "var(--font-mono)", fontSize: 10,
    letterSpacing: "0.08em", textTransform: "uppercase",
  }}>
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <Logo size={18} />
    </div>
    <div>
      <div style={{ opacity: 0.55, fontSize: 9 }}>credential type</div>
      <div style={{ fontWeight: 600, marginTop: 2 }}>{kind}</div>
    </div>
    <div>
      <div style={{ opacity: 0.55, fontSize: 9 }}>document no.</div>
      <div style={{ fontWeight: 600, marginTop: 2 }}>{docNo}</div>
    </div>
    <div>
      <div style={{ opacity: 0.55, fontSize: 9 }}>issued</div>
      <div style={{ fontWeight: 600, marginTop: 2 }}>{issued}</div>
    </div>
    <div>
      <div style={{ opacity: 0.55, fontSize: 9 }}>{revoked ? "revoked" : "valid"}</div>
      <div style={{ fontWeight: 600, marginTop: 2, color: revoked ? "var(--terra)" : "var(--sage)" }}>
        ● {revoked ? "revoked " + revoked : "active"}
      </div>
    </div>
  </div>
);

// MRZ-style (machine-readable zone) footer band like a passport.
const MRZBand = ({ lines }) => (
  <div style={{
    padding: "12px 24px",
    background: "var(--bg-2)",
    borderTop: "2px dashed var(--line-2)",
    fontFamily: "var(--font-mono)",
    fontSize: 11, lineHeight: 1.6,
    color: "var(--ink-2)",
    letterSpacing: "0.08em",
    overflowX: "hidden",
  }}>
    {lines.map((l, i) => (
      <div key={i} style={{ whiteSpace: "nowrap" }}>{l}</div>
    ))}
  </div>
);

// SECTION HEADER (formal small caps)
const SectionHeader = ({ children, n }) => (
  <div style={{
    display: "flex", alignItems: "baseline", gap: 8,
    padding: "10px 0 8px",
    borderBottom: "1.5px solid var(--ink)",
    marginBottom: 10,
  }}>
    {n && <span className="mono" style={{ fontSize: 10, color: "var(--mute)", fontWeight: 600 }}>§{n}</span>}
    <h3 className="display" style={{
      fontSize: 11, fontWeight: 700, margin: 0,
      letterSpacing: "0.1em", textTransform: "uppercase",
    }}>{children}</h3>
  </div>
);

// SUBJECT TYPE STAMP — the rubber-stamp circular seal
const SubjectStamp = ({ kind = "human", verified = true }) => {
  const cfg = {
    human:    { color: "var(--terra)", letter: "H", word: "human · individual" },
    org:      { color: "var(--ink)",   letter: "O", word: "organization · collective" },
    agent:    { color: "var(--plum)",  letter: "A", word: "agent · autonomous" },
    runner:   { color: "var(--sage)",  letter: "R", word: "runner · executor" },
    vendor:   { color: "var(--gold)",  letter: "V", word: "vendor · marketplace" },
    node:     { color: "var(--sky)",   letter: "N", word: "node · federation" },
  }[kind];
  return (
    <div style={{
      width: 88, height: 88, borderRadius: 999,
      border: "2.5px solid " + cfg.color,
      color: cfg.color,
      display: "inline-flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      transform: "rotate(-7deg)",
      fontFamily: "var(--font-mono)",
      letterSpacing: "0.08em", textTransform: "uppercase",
      opacity: verified ? 0.85 : 0.5,
      position: "relative",
    }}>
      <div style={{ fontSize: 9, fontWeight: 700 }}>{verified ? "verified" : "unverified"}</div>
      <div className="display" style={{ fontSize: 30, fontWeight: 700, lineHeight: 1, margin: "4px 0" }}>{cfg.letter}</div>
      <div style={{ fontSize: 6.5, fontWeight: 600, textAlign: "center", padding: "0 8px" }}>{cfg.word}</div>
      {/* dotted border ring inside */}
      <div style={{ position: "absolute", inset: 5, borderRadius: 999, border: "1px dotted " + cfg.color, opacity: 0.5 }}/>
    </div>
  );
};

// QR-style block (decorative; signals "scan to verify on ledger")
const QRBlock = ({ size = 64, seed = "@anon" }) => {
  const h = seedHash(seed);
  const rnd = seedRand(h);
  const grid = 9;
  const cells = [];
  for (let y = 0; y < grid; y++) {
    for (let x = 0; x < grid; x++) {
      // corner finder squares
      const inCorner = (x < 3 && y < 3) || (x > grid - 4 && y < 3) || (x < 3 && y > grid - 4);
      const filled = inCorner
        ? (x === 0 || x === 2 || y === 0 || y === 2 || (x === 1 && y === 1) || (x === grid-1) || (y === grid-1))
          ? true : (x !== 1 && y !== 1)
        : rnd() > 0.5;
      if (filled) cells.push({ x, y });
    }
  }
  const cs = size / grid;
  return (
    <svg width={size} height={size} style={{ display: "block" }}>
      {cells.map((c, i) => (
        <rect key={i} x={c.x * cs + 0.5} y={c.y * cs + 0.5} width={cs - 1} height={cs - 1} fill="var(--ink)"/>
      ))}
    </svg>
  );
};

window.Identicon = Identicon;
window.Fingerprint = Fingerprint;
window.VerifiedLink = VerifiedLink;
window.ScoreBar = ScoreBar;
window.RiskTier = RiskTier;
window.ReceiptsRibbon = ReceiptsRibbon;
window.TrustTimeline = TrustTimeline;
window.PassportHeader = PassportHeader;
window.MRZBand = MRZBand;
window.SectionHeader = SectionHeader;
window.SubjectStamp = SubjectStamp;
window.QRBlock = QRBlock;
