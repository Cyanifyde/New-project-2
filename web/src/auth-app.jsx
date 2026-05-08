// Auth app — design canvas with 6 artboards.
const AuthApp = () => {
  const [t, setTweak] = useTweaks(/*EDITMODE-BEGIN*/{
    "theme": "light"
  }/*EDITMODE-END*/);

  React.useEffect(() => {
    document.querySelectorAll(".cairn-app").forEach(el => el.setAttribute("data-theme", t.theme));
  });

  return (
    <>
      <DesignCanvas>
        <DCSection id="auth"
          title="Cairn — Login & step-up auth"
          subtitle="Passkey-first sign-in, plus the same shell for sensitive-action confirmation, recovery, device approval, and session-warning lock screens. Every step-up ends in a signed trust receipt.">

          <DCArtboard id="a1" label="01 · Sign in (passkey-first)" width={1280} height={900}>
            <AuthV1Signin />
          </DCArtboard>

          <DCArtboard id="a2" label="02 · Approve a new device (travel-aware)" width={1280} height={900}>
            <AuthV2Device />
          </DCArtboard>

          <DCArtboard id="a3" label="03 · Step-up · transfer org (quorum + time-lock)" width={1280} height={900}>
            <AuthV3Stepup />
          </DCArtboard>

          <DCArtboard id="a4" label="04 · Step-up · add SSH key (signed receipt)" width={1280} height={900}>
            <AuthV4SSH />
          </DCArtboard>

          <DCArtboard id="a5" label="05 · Recovery / lost device" width={1280} height={900}>
            <AuthV5Recovery />
          </DCArtboard>

          <DCArtboard id="a6" label="06 · Session warning · lock screen" width={1280} height={900}>
            <AuthV6Lock />
          </DCArtboard>
        </DCSection>
      </DesignCanvas>

      <TweaksPanel title="Tweaks">
        <TweakSection label="Theme" />
        <TweakRadio label="Mode" value={t.theme} options={["light","dark"]} onChange={v => setTweak("theme", v)} />
      </TweaksPanel>
    </>
  );
};

ReactDOM.createRoot(document.getElementById("auth-root")).render(<AuthApp />);
