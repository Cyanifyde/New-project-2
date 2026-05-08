const ProfileApp = () => {
  const [t, setTweak] = useTweaks(/*EDITMODE-BEGIN*/{"theme":"light"}/*EDITMODE-END*/);
  React.useEffect(() => {
    document.querySelectorAll(".cairn-app").forEach(el => el.setAttribute("data-theme", t.theme));
  });
  return (
    <>
      <DesignCanvas>
        <DCSection id="profile"
          title="Cairn — Profile / trust card"
          subtitle="Six passport-styled credential pages, one per subject type. Verified links, signing keys, reputation rationale, moderation status, trust timelines, receipts ribbon, and identicons generated from each public key.">
          <DCArtboard id="p1" label="01 · Human contributor · public" width={1280} height={1080}><ProfileV1/></DCArtboard>
          <DCArtboard id="p2" label="02 · Organization / collective · public" width={1280} height={1080}><ProfileV2/></DCArtboard>
          <DCArtboard id="p3" label="03 · AI agent · public" width={1280} height={1080}><ProfileV3/></DCArtboard>
          <DCArtboard id="p4" label="04 · Vendor / marketplace seller · public" width={1280} height={1080}><ProfileV4/></DCArtboard>
          <DCArtboard id="p5" label="05 · Runner / executor · OWNER view" width={1280} height={1080}><ProfileV5/></DCArtboard>
          <DCArtboard id="p6" label="06 · Node operator (federation peer) · public" width={1280} height={1080}><ProfileV6/></DCArtboard>
        </DCSection>
      </DesignCanvas>
      <TweaksPanel title="Tweaks">
        <TweakSection label="Theme"/>
        <TweakRadio label="Mode" value={t.theme} options={["light","dark"]} onChange={v=>setTweak("theme",v)}/>
      </TweaksPanel>
    </>
  );
};
ReactDOM.createRoot(document.getElementById("profile-root")).render(<ProfileApp/>);
