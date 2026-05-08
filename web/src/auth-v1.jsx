// V1 — Sign in (passkey-first, warm)
const AuthV1Signin = () => (
  <AuthStage>
    <div style={{ display: "flex", gap: 28, alignItems: "stretch" }}>
      <AuthCard width={420}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 6 }}>
          <PasskeyCeremony size={88} />
        </div>
        <AuthHead
          eyebrow="welcome back"
          title="Hello, Mira."
          sub="You signed in last from this MacBook 4 days ago. Use your passkey to pick up where you left off."
        />
        <PasskeyButton label="Continue with passkey" sub="Touch ID · saved on this device" animate />
        <div style={{ marginTop: 14, padding: "12px 14px", background: "var(--bg-2)", borderRadius: 10,
          display: "flex", alignItems: "center", gap: 10, fontSize: 12, color: "var(--ink-2)" }}>
          <Avatar name="Mira Okafor" size={22} />
          <span style={{ flex: 1, minWidth: 0 }}>
            <span className="mono" style={{ color: "var(--mute)" }}>signing in as</span>{" "}
            <b style={{ color: "var(--ink)" }}>@mira</b>
          </span>
          <button style={{ fontSize: 12, color: "var(--mute)" }}>not you?</button>
        </div>
        <OtherWays items={[
          { icon: "shield", label: "Hardware security key", sub: "YubiKey · NFC · USB" },
          { icon: "doc",    label: "Email a magic link",    sub: "to mira@meadow.dev" },
          { icon: "clock",  label: "Authenticator app",     sub: "TOTP · 6-digit" },
          { icon: "audit",  label: "I lost my device",      sub: "Recover this account" },
        ]} />
      </AuthCard>

      {/* Right side: the "what is here" panel — context that helps users orient */}
      <ReceiptPanel
        title="This sign-in"
        status={<span className="chip sage"><span className="dot" /> normal</span>}
        entries={[
          { done: true, label: "Device recognized", time: "now", detail: "MacBook Pro · Safari 17 · macOS 15.4",
            chips: ["seen 412 times", "trust: high"] },
          { done: true, label: "Network", time: "now", detail: "Lisbon, PT · 38.72°N · home location",
            chips: ["IPv6", "ASN 12345 NOS"] },
          { now: true, label: "Awaiting passkey", time: "—", detail: "Tap your fingerprint sensor to continue.",
            chips: ["WebAuthn", "user-verified"] },
          { label: "Session token issued", time: "queued", detail: "Will be valid for 24 hours unless you check 'remember this device' below." },
        ]}
        signature="ed25519:c4f9 8a01 3d72 1abc · pending"
        footer={
          <div style={{ marginTop: 18, paddingTop: 14, borderTop: "1px solid var(--line)" }}>
            <label style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 12, color: "var(--ink-2)", cursor: "pointer" }}>
              <span style={{ width: 16, height: 16, borderRadius: 4, background: "var(--terra)",
                display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                <I name="check" size={11} sw={3} style={{ color: "#fff" }}/>
              </span>
              Remember this device for 30 days
            </label>
          </div>
        }
      />
    </div>
  </AuthStage>
);
window.AuthV1Signin = AuthV1Signin;
