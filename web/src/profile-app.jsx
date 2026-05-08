// Cairn — Profile / trust card.
// Each variant is a standalone, viewport-filling page; URL hash picks one.

const PROFILE_VARIANTS = [
  { id: "human",    short: "Human",    label: "01 · Human contributor · public",                     component: () => <ProfileV1 /> },
  { id: "org",      short: "Org",      label: "02 · Organization / collective · public",             component: () => <ProfileV2 /> },
  { id: "agent",    short: "AI agent", label: "03 · AI agent · public",                              component: () => <ProfileV3 /> },
  { id: "vendor",   short: "Vendor",   label: "04 · Vendor / marketplace seller · public",           component: () => <ProfileV4 /> },
  { id: "runner",   short: "Runner",   label: "05 · Runner / executor · OWNER view",                 component: () => <ProfileV5 /> },
  { id: "node",     short: "Node op",  label: "06 · Node operator (federation peer) · public",       component: () => <ProfileV6 /> },
];

const ProfileApp = () => {
  const [variantId, setVariantId] = useHashRoute(PROFILE_VARIANTS, PROFILE_VARIANTS[0].id);
  const [theme, setTheme] = useTheme();
  const Variant = (PROFILE_VARIANTS.find(v => v.id === variantId) || PROFILE_VARIANTS[0]).component;

  return (
    <>
      <main className="surface-page">
        <Variant />
      </main>
      <SiteShell
        surfaceLabel="Profile"
        variants={PROFILE_VARIANTS}
        activeId={variantId}
        onSelect={setVariantId}
        theme={theme}
        setTheme={setTheme}
      />
    </>
  );
};

ReactDOM.createRoot(document.getElementById("profile-root")).render(<ProfileApp />);
