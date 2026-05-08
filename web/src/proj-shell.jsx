// Shared project header + tabs.
const PROJECT = {
  name: "shoreline/drift",
  tagline: "Offline-first database with passkey-bound migrations and signed receipts.",
  steward: "@meadow-collective",
  license: "Apache-2.0 + receipts addendum",
  version: "v0.18.2",
  released: "3 days ago",
  stars: 2418,
  forks: 142,
  contributors: 38,
  custody: "2-of-3 quorum · @meadow-collective",
};

const ProjectHeader = ({ tab = "overview", custody = true }) => (
  <header style={{ borderBottom: "1px solid var(--line)", background: "var(--bg)" }}>
    {/* custody banner */}
    {custody && (
      <div style={{
        padding: "6px 28px",
        background: "color-mix(in oklab, var(--sage) 8%, var(--bg))",
        borderBottom: "1px solid color-mix(in oklab, var(--sage) 22%, var(--line))",
        display: "flex", alignItems: "center", gap: 12,
        fontSize: 11, color: "var(--ink-2)",
      }}>
        <I name="shield" size={12} style={{ color: "var(--sage-2)" }}/>
        <span>Custody · <b>2-of-3 quorum</b> held by @meadow-collective · 24h time-lock · last rotated <span className="mono">apr 2025</span></span>
        <div style={{ flex: 1 }}/>
        <span className="mono" style={{ color: "var(--mute)" }}>verified · receipt R-7Q3F·LXXR9</span>
      </div>
    )}
    <div style={{ padding: "16px 28px", display: "flex", alignItems: "center", gap: 16 }}>
      <Logo size={20}/>
      <span style={{ fontSize: 13, color: "var(--mute)" }}>/</span>
      <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
        <span className="mono" style={{ fontSize: 14, color: "var(--mute)" }}>shoreline /</span>
        <h1 className="display" style={{ fontSize: 22, fontWeight: 600, letterSpacing: "-0.02em", margin: 0 }}>drift</h1>
        <span className="chip ghost mono">v0.18.2</span>
      </div>
      <div style={{ flex: 1 }}/>
      <button style={{
        display: "inline-flex", alignItems: "center", gap: 8,
        padding: "7px 14px", borderRadius: 8,
        background: "var(--paper)", border: "1px solid var(--line)",
        fontSize: 12, color: "var(--mute)", minWidth: 320,
      }}>
        <I name="search" size={13}/>
        <span style={{ flex: 1, textAlign: "left" }}>Search code, tasks, patches…</span>
        <Kbd>⌘K</Kbd>
      </button>
      <ActionBtn><I name="bookmark" size={11}/> Watch · 412</ActionBtn>
      <ActionBtn><I name="star" size={11}/> Star · 2,418</ActionBtn>
      <ActionBtn><I name="fork" size={11}/> Fork · 142</ActionBtn>
      <ActionBtn primary>Contribute</ActionBtn>
    </div>
    <ProjectTabs active={tab}/>
  </header>
);

const ProjectTabs = ({ active }) => {
  const tabs = [
    { k: "overview", l: "Overview" },
    { k: "code", l: "Code", n: "1.2k" },
    { k: "tasks", l: "Tasks", n: 28 },
    { k: "patches", l: "Patches", n: 14, dot: "var(--terra)" },
    { k: "releases", l: "Releases", n: 42 },
    { k: "rooms", l: "Rooms", n: 3, dot: "var(--sage)" },
    { k: "docs", l: "Docs" },
    { k: "governance", l: "Governance", n: 2 },
    { k: "packages", l: "Packages", n: 6 },
  ];
  return (
    <nav style={{ padding: "0 28px", display: "flex", gap: 0, alignItems: "center", borderTop: "1px solid var(--line)" }}>
      {tabs.map(t => (
        <button key={t.k} style={{
          display: "inline-flex", alignItems: "center", gap: 7,
          padding: "10px 14px", fontSize: 13, fontWeight: active === t.k ? 600 : 500,
          color: active === t.k ? "var(--ink)" : "var(--ink-2)",
          borderBottom: "2px solid " + (active === t.k ? "var(--terra)" : "transparent"),
          marginBottom: -1,
        }}>
          {t.dot && <span style={{ width: 6, height: 6, borderRadius: 999, background: t.dot }}/>}
          {t.l}
          {t.n != null && <span className="mono tnum" style={{ fontSize: 10, color: "var(--mute)" }}>{t.n}</span>}
        </button>
      ))}
    </nav>
  );
};

window.PROJECT = PROJECT;
window.ProjectHeader = ProjectHeader;
window.ProjectTabs = ProjectTabs;
