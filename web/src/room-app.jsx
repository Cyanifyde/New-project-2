const RoomApp = () => {
  const [t, setTweak] = useTweaks(/*EDITMODE-BEGIN*/{"theme":"light"}/*EDITMODE-END*/);
  React.useEffect(() => {
    document.querySelectorAll(".cairn-app").forEach(el => el.setAttribute("data-theme", t.theme));
  });
  return (
    <>
      <DesignCanvas>
        <DCSection id="rooms"
          title="Cairn — Room / chat workspace"
          subtitle="Eight directions for the project room. Same data (drift · #general) shown through eight lenses — from a conventional firehose to a novel river-of-topics view. Slack-style sidebar, branching threads as their own sub-rooms, first-class agents with receipts, live cursors and typing.">
          <DCArtboard id="rm1" label="01 · Classic firehose · member"          width={1280} height={880}><RoomV1/></DCArtboard>
          <DCArtboard id="rm2" label="02 · Steward / mod view + queue"         width={1280} height={880}><RoomV2/></DCArtboard>
          <DCArtboard id="rm3" label="03 · First-time visitor · room preview"  width={1280} height={880}><RoomV3/></DCArtboard>
          <DCArtboard id="rm4" label="04 · Active huddle · voice + share"      width={1280} height={880}><RoomV4/></DCArtboard>
          <DCArtboard id="rm5" label="05 · Branching thread as sub-room"       width={1280} height={880}><RoomV5/></DCArtboard>
          <DCArtboard id="rm6" label="06 · Live cursors + typing presence"     width={1280} height={880}><RoomV6/></DCArtboard>
          <DCArtboard id="rm7" label="07 · Agent-heavy · agents post receipts" width={1280} height={880}><RoomV7/></DCArtboard>
          <DCArtboard id="rm8" label="08 · River of topics (novel)"            width={1280} height={880}><RoomV8/></DCArtboard>
        </DCSection>
      </DesignCanvas>
      <TweaksPanel title="Tweaks">
        <TweakSection label="Theme"/>
        <TweakRadio label="Mode" value={t.theme} options={["light","dark"]} onChange={v=>setTweak("theme",v)}/>
      </TweaksPanel>
    </>
  );
};
ReactDOM.createRoot(document.getElementById("room-root")).render(<RoomApp/>);
