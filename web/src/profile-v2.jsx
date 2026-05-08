// V2 — ORGANIZATION / COLLECTIVE (public viewer POV)
// Quorum + co-signers + cross-org affiliations graph.
const ProfileV2 = () => {
  const seed = "org-meadow-collective-v2";
  return (
    <Passport kind="Organization · collective" docNo="O-MDW00-COLL2" issued="2023-09-04"
      accent="var(--ink)"
      mrz={[
        "O<<MEADOW<COLLECTIVE<<<<<<<<<<<<<<<<<<<<<<<<<<<<",
        "QRM<2OF3<TLOCK24H<<MULTI<ED25519<<<<<<<<<<<<<<<5",
      ]}>
      <div style={{ padding: "26px 36px", display: "grid", gridTemplateColumns: "auto 1fr 320px", gap: 28, alignItems: "start" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
          <Identicon seed={seed} size={140}/>
          <SubjectStamp kind="org" verified/>
        </div>
        <div>
          <div className="mono" style={{ fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--mute)", marginBottom: 6 }}>Registered collective</div>
          <h1 className="display" style={{ fontSize: 40, fontWeight: 600, letterSpacing: "-0.025em", margin: "0 0 4px", lineHeight: 1.05 }}>Meadow Collective</h1>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 13, color: "var(--ink-2)", marginBottom: 18 }}>
            <span className="mono">@meadow-collective</span>
            <span style={{ width: 3, height: 3, borderRadius: 999, background: "var(--line-2)" }}/>
            <span>3 stewards · 12 contributors</span>
            <span style={{ width: 3, height: 3, borderRadius: 999, background: "var(--line-2)" }}/>
            <span>est. 2023</span>
          </div>
          <p style={{ fontSize: 14, color: "var(--ink-2)", lineHeight: 1.6, margin: "0 0 18px", maxWidth: 540 }}>
            We build offline-first auth and database tooling for federated apps. Public-benefit collective; surplus reinvested in audits and dependent-org grants.
          </p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <RiskTier tier="low"/>
            <span className="chip ghost mono">2-of-3 quorum</span>
            <span className="chip ghost mono">24h time-lock</span>
            <span className="chip ghost mono">audited · q3·25</span>
            <span className="chip ghost mono">14 dependent orgs</span>
          </div>
        </div>
        <aside style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <button style={{ padding: "10px 14px", borderRadius: 10, background: "var(--ink)", color: "var(--bg)", fontWeight: 600, fontSize: 13 }}>Follow collective</button>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            <ActionBtn><I name="star" size={11}/> Sponsor</ActionBtn>
            <ActionBtn><I name="users" size={11}/> Join</ActionBtn>
            <ActionBtn><I name="audit" size={11}/> Verify claim</ActionBtn>
            <ActionBtn><I name="bookmark" size={11}/> Add to trail</ActionBtn>
          </div>
          <div style={{ padding: 12, background: "var(--paper)", border: "1px solid var(--line)", borderRadius: 10, display: "flex", alignItems: "center", gap: 12 }}>
            <QRBlock size={56} seed={seed}/>
            <div>
              <div className="display" style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em" }}>Org charter</div>
              <code className="mono" style={{ fontSize: 9.5, color: "var(--mute)" }}>cairn://org/MDW0·COLL2</code>
            </div>
          </div>
        </aside>
      </div>

      <div style={{ padding: "0 36px 18px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28 }}>
        {/* §1 Quorum & co-signers */}
        <div>
          <SectionHeader n="1">Quorum &amp; co-signers · 2 of 3 · time-lock 24h</SectionHeader>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
            {[
              { name: "Mira Okafor", role: "co-steward", on: true, key: "YubiKey 5C", last: "08:41 today" },
              { name: "Devi Krishnan", role: "co-steward", on: true, key: "Ledger Nano", last: "yesterday" },
              { name: "Jonas Vossen", role: "co-steward", on: false, key: "Passkey · MBP", last: "3d ago" },
            ].map((p, i) => (
              <div key={i} style={{ padding: 12, border: "1px solid var(--line)", borderRadius: 10, background: "var(--paper)", textAlign: "center" }}>
                <div style={{ display: "flex", justifyContent: "center", marginBottom: 6 }}>
                  <Avatar name={p.name} size={36}/>
                </div>
                <div className="display" style={{ fontSize: 12, fontWeight: 600 }}>{p.name}</div>
                <div className="mono" style={{ fontSize: 10, color: "var(--mute)" }}>{p.role}</div>
                <div style={{ marginTop: 8, fontSize: 10, color: "var(--ink-2)" }}>
                  <I name="lock" size={10} style={{ verticalAlign: "-1px" }}/> {p.key}
                </div>
                <div className="mono" style={{ fontSize: 10, color: p.on ? "var(--sage-2)" : "var(--mute)", marginTop: 4 }}>
                  {p.on ? "● online" : "○ offline"} · {p.last}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* §2 Cross-org affiliations graph */}
        <div>
          <SectionHeader n="2">Cross-org affiliations</SectionHeader>
          <OrgGraph/>
        </div>
      </div>

      <div style={{ padding: "0 36px 18px", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 28 }}>
        <div>
          <SectionHeader n="3">Reputation · why 89</SectionHeader>
          <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 8 }}>
            <span className="display tnum" style={{ fontSize: 36, fontWeight: 600, letterSpacing: "-0.025em" }}>89</span>
            <span style={{ fontSize: 11, color: "var(--mute)" }}>· top 8% of orgs</span>
          </div>
          <ScoreBar label="Steward consistency" value={92}/>
          <ScoreBar label="Audit findings closed" value={86} color="var(--sage)" sub="14 of 16 · 2 in progress"/>
          <ScoreBar label="Grant promise-keeping" value={94} color="var(--gold)"/>
          <ScoreBar label="Dependent-org health" value={81} color="var(--plum)"/>
        </div>
        <div>
          <SectionHeader n="4">Moderation status</SectionHeader>
          <ModerationStatus events={[
            { type: "ok", date: "—", text: "0 sanctions, 0 active flags" },
            { type: "audit", date: "Sep 2025", text: "External audit by @harbor · clean" },
            { type: "appeal", date: "May 2024", text: "Flag dismissed · contested patent claim withdrawn" },
          ]}/>
        </div>
        <div>
          <SectionHeader n="5">Endorsing identities · 22</SectionHeader>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {["@harbor","@lighthouse-ci","@devi","@kira","@helix-fs","@drift","@atlas","@anchor","@brisk","@coast","@delta","@oak"].map(h => (
              <span key={h} className="mono" style={{
                fontSize: 11, padding: "4px 9px", borderRadius: 6,
                border: "1px solid var(--line)", background: "var(--paper)", color: "var(--ink-2)",
              }}>{h}</span>
            ))}
            <span style={{ fontSize: 11, color: "var(--mute)", padding: "4px 9px" }}>+ 10 more</span>
          </div>
        </div>
      </div>
    </Passport>
  );
};

const ModerationStatus = ({ events }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
    {events.map((e, i) => {
      const cfg = e.type === "ok" ? { c: "var(--sage)", icon: "check" }
                : e.type === "audit" ? { c: "var(--plum)", icon: "audit" }
                : e.type === "appeal" ? { c: "var(--gold)", icon: "scale" }
                : { c: "var(--terra)", icon: "flag" };
      return (
        <div key={i} style={{
          display: "grid", gridTemplateColumns: "26px 1fr", gap: 10, alignItems: "start",
          padding: "8px 10px", border: "1px solid var(--line)", borderRadius: 8, background: "var(--paper)",
        }}>
          <span style={{ width: 22, height: 22, borderRadius: 6, background: "color-mix(in oklab, " + cfg.c + " 14%, var(--paper))",
            color: cfg.c, display: "inline-flex", alignItems: "center", justifyContent: "center", border: "1px solid color-mix(in oklab," + cfg.c + " 30%, var(--line))" }}>
            <I name={cfg.icon} size={11} sw={2.4}/>
          </span>
          <div>
            <div style={{ fontSize: 12, color: "var(--ink-2)", lineHeight: 1.45 }}>{e.text}</div>
            <code className="mono" style={{ fontSize: 10, color: "var(--mute)" }}>{e.date}</code>
          </div>
        </div>
      );
    })}
  </div>
);

const OrgGraph = () => (
  <div style={{ position: "relative", height: 200, padding: 8, border: "1px solid var(--line)", borderRadius: 10, background: "var(--paper)" }}>
    <svg viewBox="0 0 360 184" width="100%" height="100%">
      {/* edges */}
      {[
        [180, 92, 80, 40], [180, 92, 290, 36], [180, 92, 60, 150], [180, 92, 320, 130], [180, 92, 200, 165],
      ].map((e, i) => <line key={i} x1={e[0]} y1={e[1]} x2={e[2]} y2={e[3]} stroke="var(--line-2)" strokeWidth="1" strokeDasharray="2 3"/>)}
      {/* central node */}
      <circle cx="180" cy="92" r="32" fill="var(--ink)"/>
      <text x="180" y="96" textAnchor="middle" fill="var(--bg)" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)">meadow</text>
      {/* satellites */}
      {[
        { x: 80, y: 40, label: "@drift", role: "depends-on", c: "var(--terra)" },
        { x: 290, y: 36, label: "@atlas", role: "uses", c: "var(--sage)" },
        { x: 60, y: 150, label: "@harbor", role: "audited-by", c: "var(--plum)" },
        { x: 320, y: 130, label: "@lighthouse-ci", role: "vouched", c: "var(--gold)" },
        { x: 200, y: 165, label: "@helix-fs", role: "co-grant", c: "var(--sky)" },
      ].map((n, i) => (
        <g key={i}>
          <circle cx={n.x} cy={n.y} r="20" fill="var(--paper)" stroke={n.c} strokeWidth="1.5"/>
          <text x={n.x} y={n.y + 3} textAnchor="middle" fill="var(--ink)" fontSize="9" fontFamily="var(--font-mono)">{n.label}</text>
          <text x={n.x} y={n.y + 30} textAnchor="middle" fill="var(--mute)" fontSize="8" fontFamily="var(--font-mono)">{n.role}</text>
        </g>
      ))}
    </svg>
  </div>
);

window.ProfileV2 = ProfileV2;
window.OrgGraph = OrgGraph;
window.ModerationStatus = ModerationStatus;
