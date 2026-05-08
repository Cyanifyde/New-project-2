const ProjectApp = () => {
  const [t, setTweak] = useTweaks(/*EDITMODE-BEGIN*/{"theme":"light"}/*EDITMODE-END*/);
  React.useEffect(() => {
    document.querySelectorAll(".cairn-app").forEach(el => el.setAttribute("data-theme", t.theme));
  });
  return (
    <>
      <DesignCanvas>
        <DCSection id="proj"
          title="Cairn — Project overview shell"
          subtitle="Six Atlas-style dashboard layouts for the project landing page. Each composes the same module library — identity, custody, health, stewards, patches, tasks, releases, governance, packages, receipts — into a different POV and density.">
          <DCArtboard id="proj1" label="01 · Atlas overview · public visitor"     width={1280} height={1100}><ProjV1/></DCArtboard>
          <DCArtboard id="proj2" label="02 · Atlas · steward (maintainer) view"   width={1280} height={1100}><ProjV2/></DCArtboard>
          <DCArtboard id="proj3" label="03 · Patch-stack-first"                   width={1280} height={1100}><ProjV3/></DCArtboard>
          <DCArtboard id="proj4" label="04 · Editorial atlas · cartographic"      width={1280} height={1100}><ProjV4/></DCArtboard>
          <DCArtboard id="proj5" label="05 · Returning contributor · resume here" width={1280} height={1100}><ProjV5/></DCArtboard>
          <DCArtboard id="proj6" label="06 · Compact / dense atlas"               width={1280} height={1100}><ProjV6/></DCArtboard>
        </DCSection>
      </DesignCanvas>
      <TweaksPanel title="Tweaks">
        <TweakSection label="Theme"/>
        <TweakRadio label="Mode" value={t.theme} options={["light","dark"]} onChange={v=>setTweak("theme",v)}/>
      </TweaksPanel>
    </>
  );
};
ReactDOM.createRoot(document.getElementById("proj-root")).render(<ProjectApp/>);
