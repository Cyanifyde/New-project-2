const InboxApp = () => {
  const [t, setTweak] = useTweaks(/*EDITMODE-BEGIN*/{"theme":"light"}/*EDITMODE-END*/);
  React.useEffect(() => {
    document.querySelectorAll(".cairn-app").forEach(el => el.setAttribute("data-theme", t.theme));
  });
  return (
    <>
      <DesignCanvas>
        <DCSection id="inbox"
          title="Cairn — Personal dashboard & inbox"
          subtitle="Six directions for the actionable work queue. Single hero metric, time-bucketed, keyboard-first, with focus mode and auto-grouped clusters. Plus an expanded item surface (PR review).">
          <DCArtboard id="ib1" label="01 · Triage queue (time-bucketed)" width={1440} height={1000}><InboxV1/></DCArtboard>
          <DCArtboard id="ib2" label="02 · Auto-grouped clusters" width={1440} height={1000}><InboxV2/></DCArtboard>
          <DCArtboard id="ib3" label="03 · Bulk triage · multi-select" width={1440} height={1000}><InboxV3/></DCArtboard>
          <DCArtboard id="ib4" label="04 · Focus mode · expanded PR review" width={1440} height={1000}><InboxV4/></DCArtboard>
          <DCArtboard id="ib5" label="05 · Inbox zero ceremony" width={1440} height={1000}><InboxV5/></DCArtboard>
          <DCArtboard id="ib6" label="06 · Workbench · queue + preview" width={1440} height={1000}><InboxV6/></DCArtboard>
        </DCSection>
      </DesignCanvas>
      <TweaksPanel title="Tweaks">
        <TweakSection label="Theme"/>
        <TweakRadio label="Mode" value={t.theme} options={["light","dark"]} onChange={v=>setTweak("theme",v)}/>
      </TweaksPanel>
    </>
  );
};
ReactDOM.createRoot(document.getElementById("inbox-root")).render(<InboxApp/>);
