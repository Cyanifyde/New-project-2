const PrintApp = () => {
  const variants = [
    { c: RoomV1, label: "01 · Classic firehose · member" },
    { c: RoomV2, label: "02 · Steward / moderator view" },
    { c: RoomV3, label: "03 · First-time visitor · room preview" },
    { c: RoomV4, label: "04 · Active huddle · voice + screenshare" },
    { c: RoomV5, label: "05 · Branching thread as sub-room" },
    { c: RoomV6, label: "06 · Live cursors + typing presence" },
    { c: RoomV7, label: "07 · Agent-heavy · agents post receipts" },
    { c: RoomV8, label: "08 · River of topics (novel)" },
  ];
  return (
    <>
      {variants.map((v, i) => (
        <section key={i} className="print-page">
          <div className="print-label">
            <span className="mono">cairn · room · {v.label}</span>
          </div>
          <div className="print-frame">
            <v.c/>
          </div>
        </section>
      ))}
    </>
  );
};
ReactDOM.createRoot(document.getElementById("room-root")).render(<PrintApp/>);

// auto-print after fonts + JSX are ready
(async () => {
  if (document.fonts && document.fonts.ready) { await document.fonts.ready; }
  await new Promise(r => setTimeout(r, 800));
  window.print();
})();
