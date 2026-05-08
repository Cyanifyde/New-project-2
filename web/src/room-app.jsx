// Cairn — Room / chat workspace.
// Each variant is a standalone, viewport-filling page; URL hash picks one.

const ROOM_VARIANTS = [
  { id: "firehose", short: "Firehose",  label: "01 · Classic firehose · member",          component: () => <RoomV1 /> },
  { id: "mod",      short: "Mod",       label: "02 · Steward / mod view + queue",         component: () => <RoomV2 /> },
  { id: "visitor",  short: "Visitor",   label: "03 · First-time visitor · room preview",  component: () => <RoomV3 /> },
  { id: "huddle",   short: "Huddle",    label: "04 · Active huddle · voice + share",      component: () => <RoomV4 /> },
  { id: "thread",   short: "Threads",   label: "05 · Branching thread as sub-room",       component: () => <RoomV5 /> },
  { id: "cursors",  short: "Cursors",   label: "06 · Live cursors + typing presence",     component: () => <RoomV6 /> },
  { id: "agents",   short: "Agents",    label: "07 · Agent-heavy · agents post receipts", component: () => <RoomV7 /> },
  { id: "river",    short: "River",     label: "08 · River of topics (novel)",            component: () => <RoomV8 /> },
];

const RoomApp = () => {
  const [variantId, setVariantId] = useHashRoute(ROOM_VARIANTS, ROOM_VARIANTS[0].id);
  const [theme, setTheme] = useTheme();
  const Variant = (ROOM_VARIANTS.find(v => v.id === variantId) || ROOM_VARIANTS[0]).component;

  return (
    <>
      <main className="surface-page">
        <Variant />
      </main>
      <SiteShell
        surfaceLabel="Room"
        variants={ROOM_VARIANTS}
        activeId={variantId}
        onSelect={setVariantId}
        theme={theme}
        setTheme={setTheme}
      />
    </>
  );
};

ReactDOM.createRoot(document.getElementById("room-root")).render(<RoomApp />);
