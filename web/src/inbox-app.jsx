// Cairn — Personal dashboard & inbox.
// Each variant is a standalone, viewport-filling page; URL hash picks one.

const INBOX_VARIANTS = [
  { id: "triage",    short: "Triage",     label: "01 · Triage queue (time-bucketed)",   component: () => <InboxV1 /> },
  { id: "clusters",  short: "Clusters",   label: "02 · Auto-grouped clusters",          component: () => <InboxV2 /> },
  { id: "bulk",      short: "Bulk",       label: "03 · Bulk triage · multi-select",     component: () => <InboxV3 /> },
  { id: "focus",     short: "Focus",      label: "04 · Focus mode · expanded PR",       component: () => <InboxV4 /> },
  { id: "zero",      short: "Inbox zero", label: "05 · Inbox zero ceremony",            component: () => <InboxV5 /> },
  { id: "workbench", short: "Workbench",  label: "06 · Workbench · queue + preview",    component: () => <InboxV6 /> },
];

const InboxApp = () => {
  const [variantId, setVariantId] = useHashRoute(INBOX_VARIANTS, INBOX_VARIANTS[0].id);
  const [theme, setTheme] = useTheme();
  const Variant = (INBOX_VARIANTS.find(v => v.id === variantId) || INBOX_VARIANTS[0]).component;

  return (
    <>
      <main className="surface-page">
        <Variant />
      </main>
      <SiteShell
        surfaceLabel="Inbox"
        variants={INBOX_VARIANTS}
        activeId={variantId}
        onSelect={setVariantId}
        theme={theme}
        setTheme={setTheme}
      />
    </>
  );
};

ReactDOM.createRoot(document.getElementById("inbox-root")).render(<InboxApp />);
