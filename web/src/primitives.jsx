// Shared primitives for Cairn search/discovery
// Exports to window: Sparkline, CodeShape, TrustChip, Avatar, EntityIcon,
// LangDot, NLBar, FilterRail, FacetGroup, Logo, IconBtn, sample data.

// ---------- ICONS (inline SVG, all stroke-based, friendly) ----------
const Icon = ({ d, size = 16, fill = "none", sw = 1.5, style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor"
    strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" style={style}>
    {typeof d === "string" ? <path d={d} /> : d}
  </svg>
);

const Icons = {
  search: "M11 19a8 8 0 1 1 0-16 8 8 0 0 1 0 16zM21 21l-4.3-4.3",
  sparkles: "M12 3v4M12 17v4M3 12h4M17 12h4M5.5 5.5l2.8 2.8M15.7 15.7l2.8 2.8M5.5 18.5l2.8-2.8M15.7 8.3l2.8-2.8",
  pin: "M12 3v8M8 11h8l-2 4H10l-2-4zM12 15v6",
  bell: "M6 8a6 6 0 0 1 12 0c0 7 3 7 3 9H3c0-2 3-2 3-9zM10 21a2 2 0 0 0 4 0",
  share: "M4 12v7h16v-7M16 6l-4-4-4 4M12 2v13",
  layers: "M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5M3 18l9 5 9-5",
  map: "M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14",
  filter: "M3 5h18l-7 9v6l-4-2v-4L3 5z",
  check: "M5 12l5 5 9-11",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z",
  lock: "M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3",
  pkg: "M12 3l9 5v8l-9 5-9-5V8l9-5zM3 8l9 5 9-5M12 13v10",
  doc: "M6 3h9l5 5v13H6V3zM15 3v5h5",
  users: "M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17 21v-2a4 4 0 0 0-3-3.9M15 3.1a4 4 0 0 1 0 7.8",
  store: "M3 9l1.5-5h15L21 9M3 9v11h18V9M3 9c0 1.7 1.3 3 3 3s3-1.3 3-3 1.3 3 3 3 3-1.3 3-3 1.3 3 3 3 3-1.3 3-3",
  code: "M8 8l-5 4 5 4M16 8l5 4-5 4M14 4l-4 16",
  repo: "M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3V4zM5 17a3 3 0 0 1 3-3h11",
  star: "M12 3l2.7 6 6.3.6-4.7 4.4 1.4 6.5L12 17l-5.7 3.5L7.7 14 3 9.6l6.3-.6z",
  fork: "M6 3v6m0 0a3 3 0 1 0 0 6m0-6a3 3 0 1 1 0 6m0 0v3m12-15v3a3 3 0 0 1-3 3h-6m9-6a3 3 0 1 0 0 0",
  arrow_right: "M5 12h14M13 5l7 7-7 7",
  arrow_up: "M12 19V5M5 12l7-7 7 7",
  arrow_down: "M12 5v14M5 12l7 7 7-7",
  chevron_d: "M6 9l6 6 6-6",
  chevron_r: "M9 6l6 6-6 6",
  plus: "M12 5v14M5 12h14",
  minus: "M5 12h14",
  x: "M6 6l12 12M18 6L6 18",
  more: "M5 12h.01M12 12h.01M19 12h.01",
  graph: "M5 19V5h14v14zM5 14l4-4 3 3 4-5 3 3",
  compass: "M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zM10 14l-1 4 4-1 1-4-4 1z",
  globe: "M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zM3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18",
  bookmark: "M6 3h12v18l-6-4-6 4V3z",
  clock: "M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zM12 7v6l4 2",
  flag: "M5 21V4h12l-2 4 2 4H5",
  sun: "M12 4v2M12 18v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4",
  moon: "M20 14a8 8 0 1 1-10-10 7 7 0 0 0 10 10z",
  scale: "M12 3v18M5 7h14M5 7l-2 6a4 4 0 0 0 8 0l-2-6M19 7l-2 6a4 4 0 0 0 8 0l-2-6",
  diff: "M9 5H4v14h5M15 5h5v14h-5M12 3v18",
  audit: "M9 11l3 3 6-7M21 12a9 9 0 1 1-9-9",
  spark: "M13 2L4 14h7l-1 8 9-12h-7z",
};

const I = ({ name, size = 16, sw = 1.5, style }) =>
  <Icon d={Icons[name]} size={size} sw={sw} style={style} />;

// ---------- LOGO ----------
const Logo = ({ size = 22 }) => (
  <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* cairn — three stacked stones */}
      <ellipse cx="12" cy="20" rx="9" ry="2.2" fill="var(--ink)" opacity=".09" />
      <path d="M5 18 Q5 13 12 13 Q19 13 19 18 Z" fill="var(--terra)" />
      <path d="M7 13 Q7 8 12 8 Q17 8 17 13 Z" fill="var(--sage)" />
      <path d="M9.2 8 Q9.2 4 12 4 Q14.8 4 14.8 8 Z" fill="var(--ink)" />
    </svg>
    <b className="display" style={{ fontWeight: 600, letterSpacing: "-0.02em", fontSize: size * 0.85 }}>cairn</b>
  </span>
);

// ---------- SPARKLINE ----------
const Sparkline = ({ data, w = 90, h = 22, stroke = "var(--sage)", fill = true }) => {
  const max = Math.max(...data, 1);
  const min = Math.min(...data, 0);
  const range = max - min || 1;
  const stepX = w / (data.length - 1);
  const pts = data.map((v, i) => [i * stepX, h - ((v - min) / range) * (h - 2) - 1]);
  const d = "M" + pts.map(p => p.map(n => n.toFixed(1)).join(",")).join(" L");
  const last = pts[pts.length - 1];
  return (
    <svg width={w} height={h} style={{ display: "block", overflow: "visible" }}>
      {fill && (
        <path d={`${d} L${w},${h} L0,${h} Z`} fill={stroke} opacity="0.12" />
      )}
      <path d={d} stroke={stroke} strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={last[0]} cy={last[1]} r="2" fill={stroke} />
    </svg>
  );
};

// ---------- CODE SHAPE (mini dep graph) ----------
const CodeShape = ({ shape = "tree", size = 64, color = "var(--ink)", muted = "var(--line-2)" }) => {
  // shapes: tree, star, line, mesh, fanout
  const c = color, m = muted;
  const r = 1.7;
  const shapes = {
    tree: (
      <g>
        <line x1="32" y1="14" x2="14" y2="32" stroke={m} />
        <line x1="32" y1="14" x2="50" y2="32" stroke={m} />
        <line x1="14" y1="32" x2="8" y2="50" stroke={m} />
        <line x1="14" y1="32" x2="22" y2="50" stroke={m} />
        <line x1="50" y1="32" x2="42" y2="50" stroke={m} />
        <line x1="50" y1="32" x2="56" y2="50" stroke={m} />
        <circle cx="32" cy="14" r={r + 0.5} fill={c} />
        {[[14,32],[50,32],[8,50],[22,50],[42,50],[56,50]].map(([x,y],i) =>
          <circle key={i} cx={x} cy={y} r={r} fill={c} />)}
      </g>
    ),
    star: (
      <g>
        {[[14,14],[50,14],[14,50],[50,50],[32,8],[32,56],[8,32],[56,32]].map(([x,y],i) =>
          <line key={i} x1="32" y1="32" x2={x} y2={y} stroke={m} />)}
        {[[14,14],[50,14],[14,50],[50,50],[32,8],[32,56],[8,32],[56,32]].map(([x,y],i) =>
          <circle key={i} cx={x} cy={y} r={r} fill={c} />)}
        <circle cx="32" cy="32" r={r + 1} fill={c} />
      </g>
    ),
    line: (
      <g>
        <path d="M8 32 L20 32 L20 20 L36 20 L36 44 L52 44 L52 32 L60 32" stroke={m} fill="none" />
        {[[8,32],[20,32],[20,20],[36,20],[36,44],[52,44],[52,32],[60,32]].map(([x,y],i) =>
          <circle key={i} cx={x} cy={y} r={r} fill={c} />)}
      </g>
    ),
    mesh: (
      <g>
        {[[14,18],[50,18],[14,46],[50,46],[32,32]].map((a, i, arr) =>
          arr.slice(i+1).map(([bx,by], j) =>
            <line key={i+","+j} x1={a[0]} y1={a[1]} x2={bx} y2={by} stroke={m} />
          )
        )}
        {[[14,18],[50,18],[14,46],[50,46],[32,32]].map(([x,y],i) =>
          <circle key={i} cx={x} cy={y} r={r} fill={c} />)}
      </g>
    ),
    fanout: (
      <g>
        <line x1="10" y1="32" x2="32" y2="32" stroke={m} />
        {[[54,12],[54,22],[54,32],[54,42],[54,52]].map(([x,y],i) => (
          <g key={i}>
            <line x1="32" y1="32" x2={x} y2={y} stroke={m} />
            <circle cx={x} cy={y} r={r} fill={c} />
          </g>
        ))}
        <circle cx="10" cy="32" r={r} fill={c} />
        <circle cx="32" cy="32" r={r + 1} fill={c} />
      </g>
    ),
  };
  return (
    <svg width={size} height={size} viewBox="0 0 64 64">
      {shapes[shape] || shapes.tree}
    </svg>
  );
};

// ---------- TRUST CHIP ----------
const TRUST = {
  verified: { label: "Verified",   icon: "check",    color: "sage" },
  audited:  { label: "Audited",    icon: "shield",   color: "sage" },
  repro:    { label: "Reproducible", icon: "audit",  color: "sage" },
  active:   { label: "Active",     icon: "spark",    color: "terra" },
  license:  { label: "MIT",        icon: "scale",    color: "ghost" },
  funded:   { label: "Funded",     icon: "star",     color: "terra" },
  bigorg:   { label: "Used at scale", icon: "users", color: "ghost" },
  ai:       { label: "AI-assisted",icon: "sparkles", color: "ghost" },
};
const TrustChip = ({ kind, override }) => {
  const t = override || TRUST[kind];
  if (!t) return null;
  return (
    <span className={`chip ${t.color}`} title={t.tooltip || t.label}>
      <I name={t.icon} size={11} sw={1.8} /> {t.label}
    </span>
  );
};

// ---------- AVATAR ----------
const Avatar = ({ name, size = 24, color }) => {
  const initials = (name || "?").split(/\s|[-_]/).filter(Boolean).slice(0,2).map(s => s[0]?.toUpperCase()).join("");
  const palette = ["var(--terra)", "var(--sage)", "var(--sky)", "var(--gold)", "var(--plum)"];
  const c = color || palette[(name || "").charCodeAt(0) % palette.length];
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", justifyContent: "center",
      width: size, height: size, borderRadius: 999,
      background: c, color: "#fff",
      fontFamily: "var(--font-display)", fontWeight: 600,
      fontSize: size * 0.42, letterSpacing: "-0.02em",
      flex: "0 0 auto",
    }}>{initials}</span>
  );
};

// ---------- ENTITY ICON ----------
const ENTITY = {
  repo: { icon: "repo", label: "Repository", color: "var(--terra)" },
  code: { icon: "code", label: "Code", color: "var(--sky)" },
  doc:  { icon: "doc", label: "Doc", color: "var(--sage)" },
  pkg:  { icon: "pkg", label: "Package", color: "var(--gold)" },
  app:  { icon: "store", label: "Marketplace", color: "var(--plum)" },
  user: { icon: "users", label: "Person", color: "var(--ink)" },
};
const EntityIcon = ({ kind, size = 16 }) => {
  const e = ENTITY[kind] || ENTITY.repo;
  return <span style={{ color: e.color, display: "inline-flex" }}><I name={e.icon} size={size} /></span>;
};

// ---------- LANGUAGE DOT ----------
const LANG = {
  ts: "#3178C6", js: "#E8B339", rs: "#D9722B", go: "#5BC0DE", py: "#3571A3",
  swift: "#F05138", md: "#888", ruby: "#CC342D", java: "#B07219", cpp: "#65A0DE",
};
const LangDot = ({ lang }) => (
  <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 11, color: "var(--mute)" }}>
    <span style={{ width: 8, height: 8, borderRadius: 999, background: LANG[lang] || "#aaa" }} />
    {lang?.toUpperCase()}
  </span>
);

// ---------- ICON BUTTON ----------
const IconBtn = ({ name, size = 16, label, onClick, active, style }) => (
  <button onClick={onClick} title={label}
    style={{
      display: "inline-flex", alignItems: "center", gap: 6,
      padding: label ? "6px 10px" : 6,
      borderRadius: 8,
      border: "1px solid var(--line)",
      background: active ? "var(--bg-3)" : "var(--paper)",
      color: "var(--ink-2)",
      fontSize: 12, fontWeight: 500,
      ...style,
    }}>
    <I name={name} size={size} />
    {label && <span>{label}</span>}
  </button>
);

// ---------- NL QUERY BAR ----------
const NLBar = ({ value, hint, big, sparkles = true, right }) => (
  <div className="card" style={{
    display: "flex", alignItems: "center", gap: 12,
    padding: big ? "16px 18px" : "10px 14px",
    borderRadius: big ? 14 : 10,
    boxShadow: big ? "0 1px 0 var(--line-2), 0 8px 24px -16px rgba(60,40,20,.18)" : "none",
  }}>
    {sparkles && <I name="sparkles" size={big ? 18 : 15} style={{ color: "var(--terra)" }} />}
    <div style={{ flex: 1, minWidth: 0 }}>
      <div className="display" style={{
        fontSize: big ? 22 : 14,
        fontWeight: 500,
        lineHeight: 1.2,
        color: "var(--ink)",
        whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
      }}>{value}</div>
      {hint && <div style={{ fontSize: 11, color: "var(--mute)", marginTop: 2 }}>{hint}</div>}
    </div>
    {right}
    <span className="chip ghost mono">⌘K</span>
  </div>
);

// ---------- FACET GROUP ----------
const FacetGroup = ({ title, children, action }) => (
  <div style={{ padding: "14px 16px", borderTop: "1px solid var(--line)" }}>
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
      <div className="display" style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--mute)" }}>{title}</div>
      {action}
    </div>
    <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>{children}</div>
  </div>
);

const FacetRow = ({ label, count, checked, onClick, dot, mono }) => (
  <button onClick={onClick} style={{
    display: "flex", alignItems: "center", gap: 8,
    padding: "4px 6px", margin: "0 -6px", borderRadius: 6,
    background: checked ? "color-mix(in oklab, var(--terra) 12%, transparent)" : "transparent",
    color: checked ? "var(--terra-2)" : "var(--ink-2)",
    width: "auto",
    textAlign: "left",
    fontFamily: mono ? "var(--font-mono)" : "var(--font-body)",
    fontSize: mono ? 11 : 13,
  }}>
    <span style={{
      width: 13, height: 13, borderRadius: 3,
      border: "1.5px solid " + (checked ? "var(--terra)" : "var(--line-2)"),
      background: checked ? "var(--terra)" : "transparent",
      display: "inline-flex", alignItems: "center", justifyContent: "center",
      flex: "0 0 auto",
    }}>{checked && <I name="check" size={10} sw={3} style={{ color: "#fff" }} />}</span>
    {dot}
    <span style={{ flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{label}</span>
    {count != null && <span className="tnum" style={{ fontSize: 11, color: "var(--mute)" }}>{count.toLocaleString()}</span>}
  </button>
);

// ---------- TOPNAV ----------
const TopNav = ({ children, right }) => (
  <header style={{
    display: "flex", alignItems: "center", gap: 24,
    padding: "14px 28px",
    borderBottom: "1px solid var(--line)",
    background: "var(--bg)",
    position: "sticky", top: 0, zIndex: 5,
  }}>
    <Logo />
    <nav style={{ display: "flex", gap: 18, fontSize: 13, color: "var(--mute)", marginLeft: 12 }}>
      <a className="nav-active" style={{ color: "var(--ink)", fontWeight: 600 }}>Discover</a>
      <a>Trails</a>
      <a>Marketplace</a>
      <a>Atlas</a>
    </nav>
    <div style={{ flex: 1 }} />
    {children}
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      {right}
      <Avatar name="Mira Okafor" size={28} />
    </div>
  </header>
);

// ---------- SAMPLE DATA ----------
const SAMPLE = {
  results: [
    {
      id: "r1", kind: "repo", name: "shoreline / drift",
      blurb: "Lightweight migration runner for Postgres + SQLite. Zero deps, idempotent, friendly errors.",
      lang: "rs", stars: 14_320, forks: 412, contribs: 47,
      shape: "tree",
      activity: [3,4,3,5,7,6,9,12,10,14,18,21],
      trust: ["verified","audited","repro","active","license"],
      reasons: { match: 0.94, freshness: 0.88, trust: 0.91, popularity: 0.62 },
      updated: "2d ago",
      author: "Shoreline Labs",
    },
    {
      id: "r2", kind: "pkg", name: "@meadow/auth",
      blurb: "Drop-in passwordless auth for Node — passkeys, magic links, OIDC. Built on Lucia.",
      lang: "ts", stars: 8_201, forks: 188, contribs: 24,
      shape: "fanout",
      activity: [2,2,3,4,5,4,7,8,10,9,12,15],
      trust: ["verified","audited","active","license","funded"],
      reasons: { match: 0.86, freshness: 0.92, trust: 0.84, popularity: 0.71 },
      updated: "9h ago",
      author: "Meadow Collective",
    },
    {
      id: "r3", kind: "repo", name: "ferraro / tilelab",
      blurb: "Vector tile renderer for editorial maps. WebGPU + Canvas2D fallback.",
      lang: "ts", stars: 3_104, forks: 67, contribs: 9,
      shape: "mesh",
      activity: [5,4,6,7,9,8,11,10,13,15,18,20],
      trust: ["active","license","bigorg"],
      reasons: { match: 0.81, freshness: 0.78, trust: 0.62, popularity: 0.48 },
      updated: "1w ago",
      author: "Lina Ferraro",
    },
    {
      id: "r4", kind: "doc", name: "Atlas › Federation overview",
      blurb: "How Cairn instances federate — protocol, trust handshake, and migration paths.",
      lang: "md", stars: 0, forks: 0, contribs: 6,
      shape: "line",
      activity: [1,1,2,2,3,3,4,5,5,6,8,9],
      trust: ["verified","repro"],
      reasons: { match: 0.79, freshness: 0.95, trust: 0.88, popularity: 0.31 },
      updated: "3h ago",
      author: "Cairn Foundation",
    },
    {
      id: "r5", kind: "user", name: "Devi Krishnan",
      blurb: "Backend systems · ex-Stripe, ex-Cloudflare. Maintains drift, rope, and barometer.",
      lang: null, stars: 0, forks: 0, contribs: 312,
      shape: "star",
      activity: [10,12,11,14,15,13,17,18,20,19,22,25],
      trust: ["verified","funded","bigorg"],
      reasons: { match: 0.74, freshness: 0.66, trust: 0.92, popularity: 0.69 },
      updated: "online",
      author: "@devi",
    },
    {
      id: "r6", kind: "app", name: "Lighthouse · CI",
      blurb: "End-to-end CI runner. Per-PR preview environments and reproducible builds.",
      lang: "go", stars: 0, forks: 0, contribs: 0,
      shape: "fanout",
      activity: [3,5,4,7,6,8,9,11,10,13,12,16],
      trust: ["verified","audited","funded","bigorg"],
      reasons: { match: 0.71, freshness: 0.85, trust: 0.94, popularity: 0.78 },
      updated: "$0 / mo + usage",
      author: "Lighthouse Inc.",
    },
    {
      id: "r7", kind: "code", name: "drift › src/runner/idempotency.rs",
      blurb: "fn ensure_once<T: Migration>(ctx: &mut Ctx, m: &T) -> Result<Outcome> { … }",
      lang: "rs", stars: 0, forks: 0, contribs: 0,
      shape: "line",
      activity: [],
      trust: ["repro"],
      reasons: { match: 0.93, freshness: 0.51, trust: 0.91, popularity: 0.20 },
      updated: "match: 12 lines",
      author: "shoreline / drift",
    },
  ],
};

// ---------- export ----------
Object.assign(window, {
  I, Icon, Icons, Logo, Sparkline, CodeShape, TrustChip, TRUST,
  Avatar, EntityIcon, ENTITY, LangDot, LANG, IconBtn, NLBar,
  FacetGroup, FacetRow, TopNav, SAMPLE,
});
