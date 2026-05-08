// Cairn — Public Discovery & Search.
// Each variant is a standalone, viewport-filling page; URL hash picks one.

const DISCOVERY_VARIANTS = [
  { id: "editorial", short: "Editorial Index", label: "01 · Editorial Index",         component: () => <V1Editorial /> },
  { id: "atlas",     short: "Atlas Map",       label: "02 · Atlas Map",               component: () => <V2Atlas /> },
  { id: "ask",       short: "Ask",             label: "03 · Ask (semantic NL query)", component: () => <V3Ask /> },
  { id: "compare",   short: "Compare",         label: "04 · Compare",                 component: () => <V4Compare /> },
  { id: "trails",    short: "Trails",          label: "05 · Trails (saved & watch)",  component: () => <V5Saved /> },
];

const App = () => {
  const [variantId, setVariantId] = useHashRoute(DISCOVERY_VARIANTS, DISCOVERY_VARIANTS[0].id);
  const [theme, setTheme] = useTheme();
  const Variant = (DISCOVERY_VARIANTS.find(v => v.id === variantId) || DISCOVERY_VARIANTS[0]).component;

  return (
    <>
      <main className="surface-page">
        <Variant />
      </main>
      <SiteShell
        surfaceLabel="Discovery"
        variants={DISCOVERY_VARIANTS}
        activeId={variantId}
        onSelect={setVariantId}
        theme={theme}
        setTheme={setTheme}
      />
    </>
  );
};

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
