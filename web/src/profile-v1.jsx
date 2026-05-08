// V1 — HUMAN CONTRIBUTOR (public viewer POV)
// The canonical passport: identicon + facts on top, two-column body below.
const ProfileV1 = () => {
  const seed = "ed25519-mira-okafor";
  const receipts = [
    { t: "00:14", what: "co-signed quorum approval", hash: "rcpt:8K2P", color: "var(--ink)" },
    { t: "00:42", what: "merged drift#412", hash: "rcpt:9LX1", color: "var(--terra)" },
    { t: "01:08", what: "vouched for @devi", hash: "rcpt:7M3Q", color: "var(--sage)" },
    { t: "02:21", what: "rotated signing key", hash: "rcpt:1AAS", color: "var(--gold)" },
    { t: "03:00", what: "audited lighthouse-ci/v2", hash: "rcpt:R44L", color: "var(--plum)" },
  ];
  return (
    <Passport kind="Human contributor" docNo="C-7Q3FX-LXXR9" issued="2024-03-12"
      mrz={[
        "C<<OKAFOR<<MIRA<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<",
        "ED25519<7Q3F<LXXR<9MPK<4U2A<B2N1<8H6S<K8E0<<<8",
      ]}>
      <div style={{ padding: "26px 36px", display: "grid", gridTemplateColumns: "auto 1fr 320px", gap: 28, alignItems: "start" }}>
        {/* Identicon + stamp */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
          <Identicon seed={seed} size={140}/>
          <SubjectStamp kind="human" verified/>
        </div>

        {/* Identity facts */}
        <div>
          <div className="mono" style={{ fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--mute)", marginBottom: 6 }}>Bearer of credential</div>
          <h1 className="display" style={{ fontSize: 40, fontWeight: 600, letterSpacing: "-0.025em", margin: "0 0 4px", lineHeight: 1.05 }}>Mira Okafor</h1>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 13, color: "var(--ink-2)", marginBottom: 18 }}>
            <span className="mono">@mira</span>
            <span style={{ width: 3, height: 3, borderRadius: 999, background: "var(--line-2)" }}/>
            <span>Lagos · Berlin</span>
            <span style={{ width: 3, height: 3, borderRadius: 999, background: "var(--line-2)" }}/>
            <span>she/her</span>
            <span style={{ width: 3, height: 3, borderRadius: 999, background: "var(--line-2)" }}/>
            <span>Joined Jan 2022</span>
          </div>
          <p style={{ fontSize: 14, color: "var(--ink-2)", lineHeight: 1.6, margin: "0 0 18px", maxWidth: 540 }}>
            Maintainer on <span className="mono" style={{ color: "var(--ink)" }}>shoreline/drift</span>. Works on offline-first databases &amp; receipt protocols. Co-steward of <span className="mono" style={{ color: "var(--ink)" }}>@meadow-collective</span>.
          </p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <RiskTier tier="low" reason="3yr history, 0 disputes"/>
            <span className="chip ghost mono">14 vouches</span>
            <span className="chip ghost mono">412 receipts</span>
            <span className="chip ghost mono">co-steward · meadow-collective</span>
          </div>
        </div>

        {/* Right: viewer actions + QR */}
        <aside style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <button style={{ padding: "10px 14px", borderRadius: 10, background: "var(--ink)", color: "var(--bg)", fontWeight: 600, fontSize: 13, display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8 }}><I name="plus" size={12} sw={2.5}/> Follow</button>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            <ActionBtn><I name="users" size={11}/> Vouch</ActionBtn>
            <ActionBtn><I name="star" size={11}/> Sponsor</ActionBtn>
            <ActionBtn><I name="bookmark" size={11}/> Add to trail</ActionBtn>
            <ActionBtn><I name="share" size={11}/> Message</ActionBtn>
          </div>
          <div style={{ marginTop: 4, padding: 12, background: "var(--paper)", border: "1px solid var(--line)", borderRadius: 10,
            display: "flex", alignItems: "center", gap: 12 }}>
            <QRBlock size={56} seed={seed}/>
            <div style={{ minWidth: 0 }}>
              <div className="display" style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--ink-2)" }}>Scan to verify</div>
              <code className="mono" style={{ fontSize: 9.5, color: "var(--mute)", display: "block", marginTop: 2, wordBreak: "break-all" }}>cairn://id/7Q3F·LXXR·9MPK</code>
            </div>
          </div>
          <ActionBtn danger><I name="flag" size={11}/> Report this profile</ActionBtn>
        </aside>
      </div>

      {/* receipts ribbon */}
      <ReceiptsRibbon receipts={receipts}/>

      {/* Body grid */}
      <div style={{ padding: "18px 36px 22px", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 28 }}>
        {/* §1 — Verified links */}
        <div>
          <SectionHeader n="1">Verified links</SectionHeader>
          <VerifiedLink icon="globe"  label="mira.okafor.dev"        url="dns-txt · cairn-id=7Q3F" status="verified" date="apr 2025"/>
          <VerifiedLink icon="code"   label="github.com/mira"        url="oauth · 4yr account · 1.2k commits" status="verified" date="mar 2024"/>
          <VerifiedLink icon="lock"   label="keys.openpgp.org"       url="0xA13F · cross-signed" status="verified" date="mar 2024"/>
          <VerifiedLink icon="users"  label="meadow-collective.dev"  url="member · co-steward" status="verified" date="jul 2024"/>
          <VerifiedLink icon="store"  label="hello@mira.okafor.dev"  url="email · dkim-signed" status="pending" date="—"/>
        </div>

        {/* §2 — Signing keys */}
        <div>
          <SectionHeader n="2">Signing keys</SectionHeader>
          <KeyRow primary device="YubiKey 5C" alg="ed25519" age="2y 4mo" rotated="2024-03-12" verified/>
          <KeyRow device="ThinkPad X1 (passkey)" alg="ed25519" age="11mo" rotated="2025-06-14" verified/>
          <KeyRow device="iPhone 15 (Secure Enclave)" alg="P-256" age="6mo" rotated="2025-11-02" verified/>
          <KeyRow device="2018 MBP (revoked)" alg="ed25519" age="—" rotated="2024-08-02" revoked/>
          <div style={{ marginTop: 10, fontSize: 11, color: "var(--mute)", display: "flex", alignItems: "center", gap: 6 }}>
            <I name="shield" size={11}/> Quorum required: <b style={{ color: "var(--ink-2)" }}>any 1 of 3</b> · time-lock: <b style={{ color: "var(--ink-2)" }}>0h</b>
          </div>
        </div>

        {/* §3 — Reputation breakdown ("why this score") */}
        <div>
          <SectionHeader n="3">Reputation · why this score</SectionHeader>
          <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 8 }}>
            <span className="display tnum" style={{ fontSize: 38, fontWeight: 600, letterSpacing: "-0.025em", lineHeight: 1 }}>92</span>
            <span style={{ fontSize: 12, color: "var(--mute)" }}>· top 4% of contributors</span>
          </div>
          <ScoreBar label="Code review quality" value={94} sub="3yr · weighted by reviewer outcomes"/>
          <ScoreBar label="Promise-keeping" value={97} color="var(--sage)" sub="0 dropped commitments / 412"/>
          <ScoreBar label="Vouch reciprocity" value={88} color="var(--gold)" sub="14 in / 11 out"/>
          <ScoreBar label="Marketplace" value={91} color="var(--plum)" sub="8 deals · 0 disputes · €18k stake-equivalent"/>
        </div>
      </div>

      <div style={{ padding: "0 36px 22px", display: "grid", gridTemplateColumns: "2fr 1fr", gap: 28 }}>
        {/* §4 — Trust timeline */}
        <div>
          <SectionHeader n="4">Trust timeline · 4 years</SectionHeader>
          <TrustTimeline range="2022 → 2026" events={[
            { x: 0.00, type: "join",      label: "joined" },
            { x: 0.12, type: "key",       label: "key·1" },
            { x: 0.30, type: "vouch",     label: "+@devi" },
            { x: 0.48, type: "milestone", label: "100 receipts" },
            { x: 0.62, type: "key",       label: "rotation" },
            { x: 0.74, type: "audit",     label: "audited" },
            { x: 0.86, type: "vouch",     label: "+@jonas" },
            { x: 0.98, type: "milestone", label: "co-steward" },
          ]}/>
        </div>

        {/* §5 — Endorsements */}
        <div>
          <SectionHeader n="5">Endorsements · 14</SectionHeader>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {[
              { name: "Devi Krishnan", who: "@devi", note: "Reviewed our auth migration end-to-end. Caught a replay bug.", time: "8mo ago" },
              { name: "Jonas Vossen",  who: "@jonas", note: "On-call partner. Cool head when production was on fire.", time: "1y ago" },
              { name: "Kira Tanaka",   who: "@kira",  note: "Built the public docs site. A craftswoman.", time: "2y ago" },
            ].map((v, i) => (
              <div key={i} style={{ padding: "10px 12px", border: "1px solid var(--line)", borderRadius: 10, background: "var(--paper)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                  <Avatar name={v.name} size={20}/>
                  <span style={{ fontSize: 12, fontWeight: 600 }}>{v.name}</span>
                  <span className="mono" style={{ fontSize: 10, color: "var(--mute)" }}>{v.who}</span>
                  <span style={{ marginLeft: "auto", fontSize: 10, color: "var(--mute)" }} className="mono">{v.time}</span>
                </div>
                <div style={{ fontSize: 12, color: "var(--ink-2)", lineHeight: 1.5 }}>"{v.note}"</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Passport>
  );
};

const KeyRow = ({ device, alg, age, rotated, verified, revoked, primary }) => (
  <div style={{
    display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 10, alignItems: "center",
    padding: "8px 0",
    borderBottom: "1px solid var(--line)",
    opacity: revoked ? 0.55 : 1,
  }}>
    <span style={{
      width: 22, height: 22, borderRadius: 6,
      background: revoked ? "var(--bg-3)" : "color-mix(in oklab, var(--ink) 8%, var(--paper))",
      display: "inline-flex", alignItems: "center", justifyContent: "center",
      border: "1px solid var(--line)",
    }}><I name={revoked ? "x" : "lock"} size={11} sw={2}/></span>
    <div style={{ minWidth: 0 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontSize: 12, fontWeight: 600 }}>{device}</span>
        {primary && <span className="chip" style={{ background: "var(--ink)", color: "var(--bg)", borderColor: "var(--ink)", fontSize: 9 }}>primary</span>}
      </div>
      <code className="mono" style={{ fontSize: 10, color: "var(--mute)" }}>{alg} · age {age} · rotated {rotated}</code>
    </div>
    <span className="mono" style={{ fontSize: 10, color: revoked ? "var(--terra-2)" : "var(--sage-2)", fontWeight: 600 }}>
      {revoked ? "REVOKED" : "● ACTIVE"}
    </span>
  </div>
);

window.ProfileV1 = ProfileV1;
window.KeyRow = KeyRow;
