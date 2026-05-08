// V4 — Step-up: Add SSH key (lower stakes, signed receipt preview)
const AuthV4SSH = () => (
  <AuthStage>
    <div style={{ display: "flex", gap: 28, alignItems: "stretch" }}>
      <AuthCard width={460}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
          <span className="chip terra"><I name="shield" size={11}/> Step-up</span>
          <span className="mono" style={{ color: "var(--mute)", fontSize: 11, marginLeft: "auto" }}>req-1d3a-9k4b</span>
        </div>

        <AuthHead
          title="Add a new SSH key to @mira"
          sub="A passkey confirmation keeps your signing keys safe even if a session is hijacked. We'll publish a signed receipt afterward."
        />

        <div style={{
          padding: 14, border: "1px solid var(--line)", borderRadius: 12,
          background: "var(--bg-2)", marginBottom: 14,
        }}>
          <div className="mono" style={{ fontSize: 10, color: "var(--mute)", marginBottom: 6 }}>FINGERPRINT · SHA256</div>
          <code className="mono" style={{ fontSize: 12, color: "var(--ink)", wordBreak: "break-all", display: "block", lineHeight: 1.5 }}>
            SHA256:bxQ7 Zk3K Lp9v 2fH8 jR4n WqM6 cT5y X8aE 1bP0 sN7h
          </code>
          <div style={{ display: "flex", gap: 14, marginTop: 10, fontSize: 11, color: "var(--mute)" }}>
            <span><b style={{ color: "var(--ink-2)" }}>type:</b> ed25519</span>
            <span><b style={{ color: "var(--ink-2)" }}>label:</b> ThinkPad X1</span>
            <span><b style={{ color: "var(--ink-2)" }}>added by:</b> 91.84.22.119</span>
          </div>
        </div>

        <RiskCallout
          level="low"
          title="Routine action with familiar context"
          body="Adding a new key from your usual home network. We'll still ask for your passkey because key changes are a privileged action."
          factors={["home location", "device trusted 412×", "no recent key churn"]}
        />

        <div style={{ marginTop: 16 }}>
          <PasskeyButton label="Confirm with passkey" sub="Touch ID will sign this action" animate />
        </div>

        <div style={{ marginTop: 12, padding: "10px 12px", display: "flex", alignItems: "center", gap: 10,
          fontSize: 12, color: "var(--ink-2)", background: "var(--bg-2)", borderRadius: 10 }}>
          <I name="audit" size={14} style={{ color: "var(--sage)" }} />
          <span style={{ flex: 1 }}>A signed receipt will be added to your <span className="lnk">security log</span>.</span>
        </div>
      </AuthCard>

      {/* Trust receipt preview — what will be issued */}
      <ReceiptPanel
        title="Trust receipt · preview"
        status={<span className="chip ghost mono">cairn / receipt</span>}
        entries={[
          { done: true, label: "Subject", time: "@mira",
            detail: "Mira Okafor · keypair holder", chips: ["org: meadow-collective"] },
          { done: true, label: "Action", time: "ssh.key.add",
            detail: "Add ed25519 public key to user", chips: ["scope: account"] },
          { done: true, label: "Material", time: "—",
            detail: "SHA256:bxQ7 Zk3K Lp9v · ed25519 · label \"ThinkPad X1\"" },
          { done: true, label: "Context", time: "—",
            detail: "MacBook Pro · Safari · Porto, PT · 91.84.22.119",
            chips: ["risk: low", "trusted device"] },
          { now: true, label: "To be signed", time: "—",
            detail: "Your passkey on this device + Cairn root key.",
            chips: ["WebAuthn user-verified", "ed25519"] },
          { label: "Published", time: "queued",
            detail: "cairn.is/r/8f12-ed25519 · transparency log." },
        ]}
        signature="ed25519:placeholder · awaiting signing ceremony"
        footer={
          <div style={{
            marginTop: 16, padding: 12, borderRadius: 10,
            background: "var(--paper)", border: "1px dashed var(--line-2)",
            display: "flex", flexDirection: "column", gap: 6,
          }}>
            <div className="mono" style={{ fontSize: 9, color: "var(--mute)" }}>WILL APPEAR IN AUDIT LOG AS</div>
            <div className="display" style={{ fontSize: 12, fontWeight: 600 }}>
              ssh.key.add · @mira · ThinkPad X1
            </div>
            <div style={{ fontSize: 11, color: "var(--mute)" }}>
              Receipts are public-by-default for orgs you maintain; private for personal accounts. <span className="lnk">Change visibility</span>.
            </div>
          </div>
        }
      />
    </div>
  </AuthStage>
);
window.AuthV4SSH = AuthV4SSH;
