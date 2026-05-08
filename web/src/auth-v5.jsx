// V5 — Recovery / lost device
const AuthV5Recovery = () => (
  <AuthStage>
    <div style={{ display: "flex", gap: 28, alignItems: "stretch" }}>
      <AuthCard width={480}>
        <AuthHead
          icon={<LockGlyph locked={false} />}
          eyebrow="account recovery"
          title="Let's get you back in, Mira."
          sub="Recovery is deliberately careful — passkeys are the most secure way in, and we don't want a bad actor here. Pick the path that's truest for you right now."
        />

        <MethodList selected="One of my hardware keys" items={[
          { icon: "shield", label: "One of my hardware keys", sub: "YubiKey, NFC token, or another saved security key", right: "best · 30s" },
          { icon: "users",  label: "A trusted teammate co-signs", sub: "Devi Krishnan or Jonas Lind from @meadow-collective" },
          { icon: "doc",    label: "Recovery codes", sub: "10 single-use codes you saved when you enrolled" },
          { icon: "clock",  label: "Time-locked email recovery", sub: "We email a link, hold for 72h, then let you back in", right: "fallback · 72h" },
        ]} />

        <div style={{ marginTop: 18, padding: 14, borderRadius: 12,
          background: "color-mix(in oklab, var(--terra) 6%, var(--paper))",
          border: "1px solid color-mix(in oklab, var(--terra) 30%, var(--line))",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
            <I name="shield" size={14} style={{ color: "var(--terra-2)" }}/>
            <span className="display" style={{ fontSize: 12, fontWeight: 700, color: "var(--terra-2)", textTransform: "uppercase", letterSpacing: "0.06em" }}>While recovery is pending</span>
          </div>
          <ul style={{ margin: 0, padding: "0 0 0 16px", fontSize: 12, color: "var(--ink-2)", lineHeight: 1.6 }}>
            <li>Your account is read-only — no key changes, no transfers, no publishes.</li>
            <li>Active sessions stay valid; you can keep working from any signed-in device.</li>
            <li>If you suspect compromise, <span className="lnk">freeze the account</span> instead.</li>
          </ul>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 16 }}>
          <button style={{
            padding: "12px 14px", borderRadius: 12,
            background: "var(--ink)", color: "var(--bg)", fontWeight: 600, fontSize: 13,
            display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 6,
          }}>Continue · 30s path <I name="arrow_right" size={13}/></button>
          <button style={{
            padding: "12px 14px", borderRadius: 12, border: "1px solid var(--line)",
            color: "var(--ink-2)", fontWeight: 600, fontSize: 13,
          }}>I'll come back later</button>
        </div>
      </AuthCard>

      {/* Right: recovery context — what we know about the request */}
      <ReceiptPanel
        title="Recovery request · in flight"
        status={<span className="chip" style={{ borderColor: "color-mix(in oklab, var(--gold) 50%, var(--line))", color: "var(--gold)" }}><span className="dot" /> awaiting</span>}
        entries={[
          { done: true, label: "Recovery requested", time: "4m ago",
            detail: "From: 91.84.22.119 · Porto, PT · Safari 17",
            chips: ["initiator: claims @mira", "rate-limited: ok"] },
          { done: true, label: "Account paused", time: "4m ago",
            detail: "Read-only mode while recovery is pending. No privileged actions accepted.",
            chips: ["scope: keys, transfers, publishes"] },
          { done: true, label: "Notifications sent", time: "3m ago",
            detail: "Email + active sessions notified. 2 admins in @meadow-collective offered to co-sign.",
            chips: ["@devi accepted", "@jonas pending"] },
          { now: true, label: "Awaiting your method", time: "now",
            detail: "Pick a recovery path on the left. Hardware key is fastest; co-sign is most resilient." },
          { label: "Verify identity", time: "queued",
            detail: "Cryptographic check against your enrolled factors. We never email unsigned reset links." },
          { label: "Re-issue passkey · sign receipt", time: "queued",
            detail: "New passkey enrolled on this device. Old passkeys revoked. Public receipt published." },
        ]}
        signature="ed25519:rec-2c9d 0e41 88aa · drafting"
      />
    </div>
  </AuthStage>
);
window.AuthV5Recovery = AuthV5Recovery;
