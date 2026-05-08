// Shared shell + routing for the standalone Cairn variant pages.
// Each surface (Discovery, Auth, Inbox, Profile, Project, Room) imports this
// file before its app.jsx and uses:
//   - useHashRoute(variants, defaultId): returns [activeId, setActiveId]
//     The active variant is reflected in window.location.hash so each variant
//     has its own bookmarkable URL.
//   - useTheme(): returns [theme, setTheme]; persists to localStorage and
//     stamps data-theme on document.body and every .cairn-app element.
//   - <SiteShell />: the floating bottom-right dock with home link, variant
//     pills, and theme toggle.

const useHashRoute = (variants, defaultId) => {
  const fromHash = () => {
    const h = (window.location.hash || "").replace(/^#/, "");
    return variants.some(v => v.id === h) ? h : defaultId;
  };

  const [id, setIdState] = React.useState(fromHash);

  React.useEffect(() => {
    const onHashChange = () => setIdState(fromHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [variants, defaultId]);

  const setId = (newId) => {
    if (newId === id) return;
    window.location.hash = newId;
  };

  return [id, setId];
};

const useTheme = () => {
  const [theme, setThemeState] = React.useState(() => {
    try {
      const saved = localStorage.getItem("cairn-theme");
      if (saved === "dark" || saved === "light") return saved;
    } catch (e) { /* localStorage may be unavailable */ }
    return "light";
  });

  React.useEffect(() => {
    try { localStorage.setItem("cairn-theme", theme); } catch (e) {}
    document.documentElement.setAttribute("data-theme", theme);
    document.body.setAttribute("data-theme", theme);
    document.querySelectorAll(".cairn-app").forEach(el =>
      el.setAttribute("data-theme", theme)
    );
  });

  return [theme, setThemeState];
};

const HomeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <ellipse cx="12" cy="20" rx="9" ry="2.2" fill="currentColor" opacity=".09" />
    <path d="M5 18 Q5 13 12 13 Q19 13 19 18 Z" fill="var(--terra)" />
    <path d="M7 13 Q7 8 12 8 Q17 8 17 13 Z" fill="var(--sage)" />
    <path d="M9.2 8 Q9.2 4 12 4 Q14.8 4 14.8 8 Z" fill="currentColor" />
  </svg>
);

const SunIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 4v2M12 18v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);
const MoonIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 14a8 8 0 1 1-10-10 7 7 0 0 0 10 10z" />
  </svg>
);

const SiteShell = ({ surfaceLabel, variants, activeId, onSelect, theme, setTheme }) => {
  const active = variants.find(v => v.id === activeId) || variants[0];
  return (
    <nav className="site-shell" aria-label="Surface variants" data-theme={theme}>
      <a href="index.html" className="site-shell__btn site-shell__home" title="Back to all Cairn surfaces" aria-label="Back to home">
        <HomeIcon />
      </a>
      <span className="site-shell__divider" aria-hidden="true" />
      <span className="site-shell__surface" title={surfaceLabel}>{surfaceLabel}</span>
      <div className="site-shell__variants" role="tablist">
        {variants.map(v => (
          <button
            key={v.id}
            type="button"
            role="tab"
            aria-selected={v.id === active.id}
            className={"site-shell__pill" + (v.id === active.id ? " site-shell__pill--active" : "")}
            onClick={() => onSelect(v.id)}
            title={v.label}
          >
            {v.short || v.label}
          </button>
        ))}
      </div>
      <span className="site-shell__divider" aria-hidden="true" />
      <button
        type="button"
        className="site-shell__btn site-shell__theme"
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        title={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
        aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      >
        {theme === "dark" ? <SunIcon /> : <MoonIcon />}
      </button>
    </nav>
  );
};

window.useHashRoute = useHashRoute;
window.useTheme = useTheme;
window.SiteShell = SiteShell;
