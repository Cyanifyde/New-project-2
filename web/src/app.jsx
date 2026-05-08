// App — mounts the design canvas with five artboards.

const App = () => {
  const [t, setTweak] = useTweaks(/*EDITMODE-BEGIN*/{
    "theme": "light"
  }/*EDITMODE-END*/);

  // apply theme globally to the inner canvas content
  React.useEffect(() => {
    const els = document.querySelectorAll(".cairn-app");
    els.forEach(el => el.setAttribute("data-theme", t.theme));
  });

  return (
    <>
      <DesignCanvas>
        <DCSection id="discovery" title="Cairn — Public Discovery & Search"
          subtitle="A friendlier GitHub alternative · five directions for the discovery surface · semantic search, trust ledger, code-shape mini-graphs, activity sparklines, atlas clustering">

          <DCArtboard id="v1" label="01 · Editorial Index" width={1440} height={1180}>
            <V1Editorial />
          </DCArtboard>

          <DCArtboard id="v2" label="02 · Atlas Map" width={1440} height={1180}>
            <V2Atlas />
          </DCArtboard>

          <DCArtboard id="v3" label="03 · Ask (semantic)" width={1440} height={1180}>
            <V3Ask />
          </DCArtboard>

          <DCArtboard id="v4" label="04 · Compare drawer" width={1440} height={1180}>
            <V4Compare />
          </DCArtboard>

          <DCArtboard id="v5" label="05 · Trails (saved & watch)" width={1440} height={1180}>
            <V5Saved />
          </DCArtboard>
        </DCSection>
      </DesignCanvas>

      <TweaksPanel title="Tweaks">
        <TweakSection label="Theme" />
        <TweakRadio
          label="Mode"
          value={t.theme}
          options={["light", "dark"]}
          onChange={v => setTweak("theme", v)}
        />
      </TweaksPanel>
    </>
  );
};

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
