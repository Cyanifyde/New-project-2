// Cairn — Project overview shell.
// Each variant is a standalone, viewport-filling page; URL hash picks one.

const PROJECT_VARIANTS = [
  { id: "public",    short: "Public visitor",  label: "01 · Atlas overview · public visitor",     component: () => <ProjV1 /> },
  { id: "steward",   short: "Steward",         label: "02 · Atlas · steward (maintainer) view",   component: () => <ProjV2 /> },
  { id: "patch",     short: "Patch-stack",     label: "03 · Patch-stack-first",                   component: () => <ProjV3 /> },
  { id: "editorial", short: "Editorial",       label: "04 · Editorial atlas · cartographic",      component: () => <ProjV4 /> },
  { id: "returning", short: "Returning",       label: "05 · Returning contributor",               component: () => <ProjV5 /> },
  { id: "compact",   short: "Compact",         label: "06 · Compact / dense atlas",               component: () => <ProjV6 /> },
];

const ProjectApp = () => {
  const [variantId, setVariantId] = useHashRoute(PROJECT_VARIANTS, PROJECT_VARIANTS[0].id);
  const [theme, setTheme] = useTheme();
  const Variant = (PROJECT_VARIANTS.find(v => v.id === variantId) || PROJECT_VARIANTS[0]).component;

  return (
    <>
      <main className="surface-page">
        <Variant />
      </main>
      <SiteShell
        surfaceLabel="Project"
        variants={PROJECT_VARIANTS}
        activeId={variantId}
        onSelect={setVariantId}
        theme={theme}
        setTheme={setTheme}
      />
    </>
  );
};

ReactDOM.createRoot(document.getElementById("proj-root")).render(<ProjectApp />);
