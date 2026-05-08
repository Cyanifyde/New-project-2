// Cairn — Login & step-up auth.
// Each variant is a standalone, viewport-filling page; URL hash picks one.

const AUTH_VARIANTS = [
  { id: "signin",    short: "Sign in",        label: "01 · Sign in (passkey-first)",                    component: () => <AuthV1Signin /> },
  { id: "device",    short: "Approve device", label: "02 · Approve a new device (travel-aware)",        component: () => <AuthV2Device /> },
  { id: "transfer",  short: "Transfer org",   label: "03 · Step-up · transfer org (quorum + time-lock)", component: () => <AuthV3Stepup /> },
  { id: "ssh",       short: "Add SSH key",    label: "04 · Step-up · add SSH key (signed receipt)",      component: () => <AuthV4SSH /> },
  { id: "recovery",  short: "Recovery",       label: "05 · Recovery / lost device",                      component: () => <AuthV5Recovery /> },
  { id: "lock",      short: "Session lock",   label: "06 · Session warning · lock screen",               component: () => <AuthV6Lock /> },
];

const AuthApp = () => {
  const [variantId, setVariantId] = useHashRoute(AUTH_VARIANTS, AUTH_VARIANTS[0].id);
  const [theme, setTheme] = useTheme();
  const Variant = (AUTH_VARIANTS.find(v => v.id === variantId) || AUTH_VARIANTS[0]).component;

  return (
    <>
      <main className="surface-page">
        <Variant />
      </main>
      <SiteShell
        surfaceLabel="Login &amp; Step-up"
        variants={AUTH_VARIANTS}
        activeId={variantId}
        onSelect={setVariantId}
        theme={theme}
        setTheme={setTheme}
      />
    </>
  );
};

ReactDOM.createRoot(document.getElementById("auth-root")).render(<AuthApp />);
