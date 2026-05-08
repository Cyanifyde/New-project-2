// V5 — RUNNER / EXECUTOR (machine identity) — OWNER POV
// Owner managing a runner: capabilities, attestation, current jobs, kill-switch.
const ProfileV5 = () => {
  const seed = "runner-rcnr-eu-west-2-7af9";
  return (
    <Passport kind="Runner · executor (machine)" docNo="R-EUW02-7AF93" issued="2025-09-01"
      accent="var(--sage)"
      mrz={[
        "R<<RUNNER<7AF9<EU<WEST<2<<<<<<<<<<<<<<<<<<<<<<<<",
        "TPM2<ATTESTED<<NIX<HASH<3F2A<UPTIME<812H<<<<<<<8",
      ]}>
      {/* Owner-mode banner */}
      <div style={{ padding: "10px 36px", background: "color-mix(in oklab, var(--sage) 8%, var(--bg))",
        borderBottom: "1px solid color-mix(in oklab, var(--sage) 25%, var(--line))",
        display: "flex", alignItems: "center", gap: 12, fontSize: 12 }}>
        <I name="lock" size={13} style={{ color: "var(--sage-2)" }}/>
        <span><b>Owner view</b> · only you and your co-stewards can see this page.</span>
        <div style={{ flex: 1 }}/>
        <ActionBtn><I name="globe" size={11}/> Preview public view</ActionBtn>
        <ActionBtn danger><I name="x" size={11}/> Emergency stop</ActionBtn>
      </div>

      <div style={{ padding: "22px 36px", display: "grid", gridTemplateColumns: "auto 1fr 280px", gap: 28, alignItems: "start" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
          <Identicon seed={seed} size={120}/>
          <SubjectStamp kind="runner" verified/>
        </div>
        <div>
          <div className="mono" style={{ fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--mute)", marginBottom: 6 }}>Machine identity · attested by TPM</div>
          <h1 className="display" style={{ fontSize: 32, fontWeight: 600, letterSpacing: "-0.022em", margin: "0 0 4px", lineHeight: 1.1 }}>runner-7af9 · eu-west-2</h1>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 13, color: "var(--ink-2)", marginBottom: 14 }}>
            <span className="mono">node-id 7AF9·E2C1</span>
            <span style={{ width: 3, height: 3, borderRadius: 999, background: "var(--line-2)" }}/>
            <span>operated by @meadow-collective</span>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <RiskTier tier="low"/>
            <span className="chip ghost mono">● online · 812h uptime</span>
            <span className="chip ghost mono">load 0.42</span>
            <span className="chip ghost mono">jobs · 14,221 lifetime</span>
            <span className="chip ghost mono">tpm2 attested</span>
            <span className="chip ghost mono">nix · 3F2A·…·BC11</span>
          </div>
        </div>
        <aside style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <ActionBtn primary><I name="audit" size={11}/> Re-attest now</ActionBtn>
          <ActionBtn><I name="lock" size={11}/> Rotate key (24h)</ActionBtn>
          <ActionBtn><I name="users" size={11}/> Edit allowlist</ActionBtn>
          <ActionBtn><I name="moon" size={11}/> Schedule maintenance</ActionBtn>
        </aside>
      </div>

      <div style={{ padding: "0 36px 18px", display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 12 }}>
        <Stat label="Jobs · last 24h" value="312" sub="med 11s · p99 4m" trend={[12,14,16,11,18,22,24,28,30,28,26,24]} color="var(--sage)"/>
        <Stat label="Failures · 24h" value="0.4%" sub="1 of 312 · transient" trend={[0,0,1,0,0,0,1,0,0,0,0,1]} color="var(--gold)"/>
        <Stat label="CPU · 24h" value="38%" sub="peak 71% at 14:00" trend={[28,30,42,55,64,71,58,46,40,38,36,38]} color="var(--terra)"/>
        <Stat label="Earnings · 30d" value="€84" sub="paid in receipts" trend={[3,2,4,3,5,4,3,3,4,5,3,4]} color="var(--gold)"/>
      </div>

      <div style={{ padding: "0 36px 18px", display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 28 }}>
        <div>
          <SectionHeader n="1">Active jobs · 4</SectionHeader>
          <JobRow id="J-9LX1" repo="shoreline/drift" what="cargo test --release" age="2m 14s" pct={64} pri="med"/>
          <JobRow id="J-8K2P" repo="meadow/auth"     what="passkey-verify build #2105"  age="38s"  pct={22} pri="high"/>
          <JobRow id="J-7M3Q" repo="cairn/atlas"     what="docs build · md→html"        age="14s"  pct={88} pri="low"/>
          <JobRow id="J-1AAS" repo="@harbor/audit"   what="image attestation · ubuntu-24" age="6s" pct={9}  pri="low"/>
        </div>
        <div>
          <SectionHeader n="2">Attestation · what's running</SectionHeader>
          <AttRow label="TPM2 quote" status="ok" detail="Verified · 14m ago"/>
          <AttRow label="nix derivation" status="ok" detail="3F2A·9C1B·…·BC11 · matches manifest"/>
          <AttRow label="kernel hash" status="ok" detail="6.6.32 lts · vendor-signed"/>
          <AttRow label="boot chain" status="ok" detail="UEFI → shim → grub → 6.6.32 · all signed"/>
          <AttRow label="containers" status="warn" detail="2 of 14 not in allowlist · auto-paused"/>
          <AttRow label="outbound network" status="ok" detail="allowlist · 12 hosts"/>
        </div>
      </div>

      <div style={{ padding: "0 36px 18px" }}>
        <SectionHeader n="3">Lifecycle &amp; key events</SectionHeader>
        <TrustTimeline range="sep 2025 → may 2026" events={[
          { x: 0.00, type: "join",     label: "provisioned" },
          { x: 0.10, type: "audit",    label: "first attest" },
          { x: 0.22, type: "key",      label: "key·1" },
          { x: 0.40, type: "milestone",label: "10k jobs" },
          { x: 0.54, type: "audit",    label: "re-attest" },
          { x: 0.68, type: "sanction", label: "drift detected" },
          { x: 0.74, type: "key",      label: "rotation" },
          { x: 0.92, type: "milestone",label: "812h uptime" },
        ]}/>
      </div>
    </Passport>
  );
};

const JobRow = ({ id, repo, what, age, pct, pri }) => {
  const c = pri === "high" ? "var(--terra)" : pri === "med" ? "var(--gold)" : "var(--sage)";
  return (
    <div style={{
      padding: "10px 12px", border: "1px solid var(--line)", borderRadius: 8,
      marginBottom: 6, background: "var(--paper)",
      display: "grid", gridTemplateColumns: "auto auto 1fr 80px 50px", gap: 12, alignItems: "center",
    }}>
      <span style={{ width: 6, height: 6, borderRadius: 999, background: c }}/>
      <code className="mono" style={{ fontSize: 10.5, color: "var(--mute)" }}>{id}</code>
      <div style={{ minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span className="mono" style={{ fontSize: 11, color: "var(--ink-2)" }}>{repo}</span>
          <span style={{ fontSize: 12, fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{what}</span>
        </div>
        <div style={{ height: 3, background: "var(--bg-3)", borderRadius: 2, marginTop: 6, overflow: "hidden" }}>
          <div style={{ width: pct + "%", height: "100%", background: c }}/>
        </div>
      </div>
      <span className="mono tnum" style={{ fontSize: 11, color: "var(--mute)", textAlign: "right" }}>{pct}%</span>
      <span className="mono" style={{ fontSize: 10, color: "var(--mute)", textAlign: "right" }}>{age}</span>
    </div>
  );
};

const AttRow = ({ label, status, detail }) => {
  const cfg = status === "ok" ? { c: "var(--sage)", icon: "check" }
            : status === "warn" ? { c: "var(--gold)", icon: "flag" }
            : { c: "var(--terra-2)", icon: "x" };
  return (
    <div style={{
      display: "grid", gridTemplateColumns: "20px 1fr auto", gap: 10, alignItems: "center",
      padding: "8px 0", borderBottom: "1px solid var(--line)",
    }}>
      <I name={cfg.icon} size={13} sw={2.4} style={{ color: cfg.c }}/>
      <div>
        <div style={{ fontSize: 12, fontWeight: 600 }}>{label}</div>
        <div style={{ fontSize: 11, color: "var(--mute)" }}>{detail}</div>
      </div>
    </div>
  );
};

window.ProfileV5 = ProfileV5;
window.JobRow = JobRow;
window.AttRow = AttRow;
