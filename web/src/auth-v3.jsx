// V3 — Step-up: Transfer org ownership (quorum + AI risk + time-lock)
const AuthV3Stepup = () => (
  <AuthStage>
    <div style={{ display: "flex", gap: 28, alignItems: "stretch", maxWidth: 1100 }}>
      <AuthCard width={520}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
          <span className="chip terra"><I name="shield" size={11}/> Step-up required</span>
          <span className="chip" style={{ borderColor: "color-mix(in oklab, var(--terra) 40%, var(--line))" }}>high stakes</span>
          <span className="mono" style={{ color: "var(--mute)", fontSize: 11, marginLeft: "auto" }}>req-h7n4-q12d</span>
        </div>

        <h1 className="display" style={{ fontSize: 26, fontWeight: 600, letterSpacing: "-0.022em", margin: "0 0 8px", lineHeight: 1.2 }}>
          Transfer ownership of <span style={{ color: "var(--terra-2)" }}>shoreline / drift</span> to <span style={{ color: "var(--terra-2)" }}>@meadow-collective</span>?
        </h1>
        <div style={{ fontSize: 13, color: "var(--mute)", lineHeight: 1.55, marginBottom: 18 }}>
          You'll lose admin rights immediately. Existing collaborators stay. Past releases keep their signatures.
        </div>

        <div style={{
          padding: "14px 16px", border: "1px solid var(--line)", borderRadius: 12,
          background: "var(--bg-2)", marginBottom: 14,
          display: "grid", gridTemplateColumns: "1fr auto 1fr", alignItems: "center", gap: 14,
        }}>
          <div>
            <div className="mono" style={{ fontSize: 10, color: "var(--mute)" }}>FROM</div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 4 }}>
              <Avatar name="Mira Okafor" size={26} />
              <span className="display" style={{ fontWeight: 600, fontSize: 13 }}>@mira</span>
            </div>
          </div>
          <I name="arrow_right" size={20} style={{ color: "var(--mute)" }} />
          <div>
            <div className="mono" style={{ fontSize: 10, color: "var(--mute)" }}>TO</div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 4 }}>
              <Avatar name="Meadow Collective" size={26} color="var(--sage)" />
              <span className="display" style={{ fontWeight: 600, fontSize: 13 }}>@meadow-collective</span>
              <span className="chip sage"><I name="check" size={9} sw={3}/> verified</span>
            </div>
          </div>
        </div>

        <RiskCallout
          level="high"
          title="This is irreversible after the time-lock expires"
          body="Drift powers production at 14 known orgs. Transfer cannot be undone once executed. We've held it for 24h and require a co-approver from your admin set."
          factors={["impacts 14 dependent orgs", "first transfer for this account", "new owner: 8 months old"]}
        />

        <div style={{ marginTop: 14 }}>
          <QuorumStrip approvals={[
            { name: "Mira Okafor", state: "ok" },
            { name: "Devi Krishnan", state: "ok" },
            { name: "Jonas Lind", state: "wait" },
          ]} />
        </div>

        <div style={{ marginTop: 14 }}>
          <TimeLockBar progress={0.32} hours={16} label="Time-locked · cancel anytime in this window" />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 8, marginTop: 18 }}>
          <button style={{
            padding: "13px 16px", borderRadius: 12,
            background: "var(--ink)", color: "var(--bg)", fontWeight: 600, fontSize: 14,
            display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8,
          }}>
            <KeyGlyph color="var(--terra)" size={14} /> Confirm with passkey · co-sign #2 of 3
          </button>
          <button style={{
            padding: "13px 16px", borderRadius: 12, border: "1px solid var(--line)",
            color: "var(--terra-2)", fontWeight: 600, fontSize: 13,
          }}>Cancel transfer</button>
        </div>
      </AuthCard>

      <ReceiptPanel
        title="Trust receipt · in-flight"
        status={<span className="chip" style={{ background: "var(--terra)", color: "#fff", borderColor: "var(--terra)" }}><span className="dot" style={{ background: "#fff" }}/> drafting</span>}
        entries={[
          { done: true, label: "Action requested", time: "8h ago",
            detail: "Transfer shoreline/drift → @meadow-collective", chips: ["initiator: @mira", "passkey #1 ok"] },
          { done: true, label: "Risk evaluated", time: "8h ago",
            detail: "High · 14 dependent orgs · first such action", chips: ["model: risk-2026.04"] },
          { done: true, label: "Co-approver invited · @devi", time: "7h ago",
            detail: "Approved with hardware key · YubiKey 5C", chips: ["passkey #2 ok"] },
          { now: true, label: "Awaiting co-approver · @jonas", time: "—",
            detail: "Or finalize with the 24h time-lock when expired.", chips: ["passkey #3 pending"] },
          { label: "Time-lock expires", time: "in 16h",
            detail: "Tomorrow at 09:24 UTC. Anyone in the quorum can cancel until then." },
          { label: "Execute transfer", time: "queued",
            detail: "Atomic; rollback only via new step-up from new owner." },
          { label: "Sign receipt · publish to ledger", time: "queued",
            detail: "Public receipt at cairn.is/r/ed25 7b21 · keeps audit trail." },
        ]}
        signature="ed25519:7b21 4c9e e02d 91ff a803 11d6 9c4a 02e1 · draft"
        footer={
          <button style={{
            marginTop: 14, width: "100%", padding: "10px 12px",
            borderRadius: 10, border: "1px solid var(--line)",
            display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8,
            fontSize: 12, color: "var(--ink-2)",
          }}><I name="share" size={12}/> Share receipt link</button>
        }
      />
    </div>
  </AuthStage>
);

window.AuthV3Stepup = AuthV3Stepup;
