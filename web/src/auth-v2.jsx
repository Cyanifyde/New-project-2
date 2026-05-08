// V2 — Approve a new device login (travel-aware)
const AuthV2Device = () => (
  <AuthStage>
    <div style={{ display: "flex", gap: 28, alignItems: "stretch" }}>
      <AuthCard width={460}>
        <AuthHead
          icon={<LockGlyph />}
          eyebrow="approve a new device"
          title="Is this you in Lisbon?"
          sub="A new sign-in attempt was made from a device we haven't seen before. Approve it on this trusted device to continue."
        />

        <MiniMap city="Lisbon, PT" />

        <div style={{ marginTop: 14, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <DevicePreview
            kind="laptop" name="ThinkPad X1 · Firefox 122" os="Ubuntu 24.04"
            seen="never seen" location="Lisbon, PT" highlight />
          <DevicePreview
            kind="phone" name="iPhone 15 Pro · this device" os="iOS 18.1"
            seen="trusted · 412 sessions" location="Porto, PT (home)" />
        </div>

        <div style={{ marginTop: 14 }}>
          <RiskCallout
            level="elevated"
            title="New city, but consistent with travel"
            body="The device is brand new on your account, but the location is 280km from home — well within the travel pattern Cairn has learned for you. We'd like a passkey before issuing a session."
            factors={["new device", "+280km from home", "ASP travel pattern match", "no impossible travel"]}
          />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 16 }}>
          <button style={{
            padding: "12px 14px", borderRadius: 12,
            background: "var(--ink)", color: "var(--bg)", fontWeight: 600, fontSize: 13,
            display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 6,
          }}><I name="check" size={13} sw={2.5}/> Yes, that's me</button>
          <button style={{
            padding: "12px 14px", borderRadius: 12,
            border: "1px solid var(--line)", background: "var(--paper)",
            color: "var(--terra-2)", fontWeight: 600, fontSize: 13,
            display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 6,
          }}><I name="x" size={13} sw={2.5}/> No, lock my account</button>
        </div>

        <div style={{ marginTop: 12, fontSize: 11, color: "var(--mute)", textAlign: "center" }}>
          Approving issues a passkey-bound session for <b className="mono" style={{ color: "var(--ink)" }}>ThinkPad X1</b>. You can revoke it any time from <span className="lnk">Devices</span>.
        </div>
      </AuthCard>

      <ReceiptPanel
        title="What changes if you approve"
        status={<span className="chip" style={{ borderColor: "color-mix(in oklab, var(--gold) 50%, var(--line))", color: "var(--gold)" }}><span className="dot" /> elevated</span>}
        entries={[
          { done: true, label: "Sign-in requested", time: "2m ago",
            detail: "ThinkPad X1 · 91.84.22.119 · Lisbon, PT", chips: ["WebAuthn challenge issued"] },
          { done: true, label: "Risk model evaluated", time: "1m ago",
            detail: "Composite 0.42 · elevated · within travel envelope", chips: ["model: pf-2026.04", "shap: travel +0.18"] },
          { now: true, label: "Awaiting your decision", time: "now",
            detail: "Approving → device added to trust ledger and a 24h session is issued.",
            chips: ["co-signed by passkey on this iPhone"] },
          { label: "Notify your team", time: "queued",
            detail: "Org admins receive a non-blocking notice for shared accounts." },
          { label: "Receipt", time: "queued",
            detail: "Cairn issues a signed receipt to your security log." },
        ]}
        signature="ed25519:7b21 4c9e e02d 91ff · pending"
      />
    </div>
  </AuthStage>
);

const DevicePreview = ({ kind, name, os, seen, location, highlight }) => (
  <div style={{
    padding: 12, borderRadius: 10,
    border: "1px solid " + (highlight ? "color-mix(in oklab, var(--gold) 60%, var(--line))" : "var(--line)"),
    background: highlight ? "color-mix(in oklab, var(--gold) 6%, var(--paper))" : "var(--bg-2)",
  }}>
    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
      <span style={{
        width: 28, height: 28, borderRadius: 6, background: "var(--paper)",
        border: "1px solid var(--line)",
        display: "inline-flex", alignItems: "center", justifyContent: "center",
      }}><I name={kind === "laptop" ? "code" : "users"} size={14} /></span>
      {highlight && <span className="chip" style={{ background: "var(--gold)", color: "#fff", borderColor: "var(--gold)", fontSize: 10 }}>NEW</span>}
    </div>
    <div className="display" style={{ fontSize: 13, fontWeight: 600, marginBottom: 2 }}>{name}</div>
    <div className="mono" style={{ fontSize: 10, color: "var(--mute)", marginBottom: 6 }}>{os}</div>
    <div style={{ fontSize: 11, color: "var(--ink-2)" }}>{location}</div>
    <div style={{ fontSize: 10, color: "var(--mute)", marginTop: 2 }}>{seen}</div>
  </div>
);

window.AuthV2Device = AuthV2Device;
