// V3 — AI AGENT (public viewer POV)
// Capabilities + risk tier explainer + sandbox limits + parent humans.
const ProfileV3 = () => {
  const seed = "agent-cartograph-v3.2";
  return (
    <Passport kind="Agent · autonomous" docNo="A-CRTG3-V0203" issued="2025-08-14"
      accent="var(--plum)"
      mrz={[
        "A<<CARTOGRAPH<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<",
        "MODEL<HAIKU45<TOOLS<14<SANDBOX<STRICT<<<<<<<<<<7",
      ]}>
      <div style={{ padding: "26px 36px", display: "grid", gridTemplateColumns: "auto 1fr 320px", gap: 28, alignItems: "start" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
          <Identicon seed={seed} size={140}/>
          <SubjectStamp kind="agent" verified/>
        </div>
        <div>
          <div className="mono" style={{ fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--mute)", marginBottom: 6 }}>Autonomous agent · supervised</div>
          <h1 className="display" style={{ fontSize: 40, fontWeight: 600, letterSpacing: "-0.025em", margin: "0 0 4px", lineHeight: 1.05 }}>Cartograph</h1>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 13, color: "var(--ink-2)", marginBottom: 18 }}>
            <span className="mono">@cartograph · v3.2.1</span>
            <span style={{ width: 3, height: 3, borderRadius: 999, background: "var(--line-2)" }}/>
            <span>operated by @harbor</span>
            <span style={{ width: 3, height: 3, borderRadius: 999, background: "var(--line-2)" }}/>
            <span>since aug 2025</span>
          </div>
          <p style={{ fontSize: 14, color: "var(--ink-2)", lineHeight: 1.6, margin: "0 0 18px", maxWidth: 540 }}>
            Reads PRs, summarizes diffs, posts review comments, can <span className="mono" style={{ color: "var(--ink)" }}>label</span> and <span className="mono" style={{ color: "var(--ink)" }}>request-changes</span>. Cannot merge, push, or spend.
          </p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <RiskTier tier="med"/>
            <span className="chip ghost mono">14 tools</span>
            <span className="chip ghost mono">strict sandbox</span>
            <span className="chip ghost mono">human-in-the-loop · merge</span>
            <span className="chip ghost mono">€0 spending cap</span>
          </div>
        </div>
        <aside style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <button style={{ padding: "10px 14px", borderRadius: 10, background: "var(--ink)", color: "var(--bg)", fontWeight: 600, fontSize: 13 }}>Authorize for my repo</button>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            <ActionBtn><I name="audit" size={11}/> Verify lineage</ActionBtn>
            <ActionBtn><I name="bookmark" size={11}/> Add to trail</ActionBtn>
            <ActionBtn><I name="share" size={11}/> Test prompt</ActionBtn>
            <ActionBtn danger><I name="flag" size={11}/> Report</ActionBtn>
          </div>
          <div style={{ padding: 12, background: "color-mix(in oklab, var(--plum) 6%, var(--paper))", border: "1px solid color-mix(in oklab, var(--plum) 25%, var(--line))", borderRadius: 10 }}>
            <div className="display" style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--plum)", marginBottom: 4 }}>Lineage</div>
            <div style={{ fontSize: 11, color: "var(--ink-2)", lineHeight: 1.5 }}>
              <span className="mono">claude-haiku-4-5</span> ← prompt by <span className="mono">@harbor</span> ← weights signed by <span className="mono">anthropic</span>
            </div>
          </div>
        </aside>
      </div>

      <div style={{ padding: "0 36px 18px", display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 28 }}>
        <div>
          <SectionHeader n="1">Capabilities · 14 tools</SectionHeader>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
            {[
              { name: "read_pr", risk: "low", note: "read-only · all repos" },
              { name: "post_comment", risk: "low", note: "as @cartograph-bot" },
              { name: "label", risk: "low", note: "shoreline/* only" },
              { name: "request_changes", risk: "med", note: "PRs assigned to it" },
              { name: "run_tests", risk: "med", note: "ephemeral runner" },
              { name: "fetch_url", risk: "med", note: "allowlist · 12 domains" },
              { name: "merge_pr", risk: "high", note: "DENIED · requires human" },
              { name: "push_branch", risk: "high", note: "DENIED" },
              { name: "spend_funds", risk: "high", note: "DENIED · cap €0" },
            ].map((c, i) => <CapRow key={i} {...c}/>)}
          </div>
        </div>
        <div>
          <SectionHeader n="2">Risk tier · medium · why</SectionHeader>
          <div style={{ padding: 14, border: "1px solid color-mix(in oklab, var(--gold) 30%, var(--line))", borderRadius: 10, background: "color-mix(in oklab, var(--gold) 5%, var(--paper))", marginBottom: 12 }}>
            <ul style={{ margin: 0, padding: "0 0 0 16px", fontSize: 12.5, color: "var(--ink-2)", lineHeight: 1.6 }}>
              <li>Can post comments visible to humans (social-engineering surface)</li>
              <li>Reads private code in 4 repos (data-exfiltration surface)</li>
              <li>No write/merge/spend (blast radius is bounded)</li>
              <li>62-day track record · 0 incidents · 814 actions</li>
            </ul>
          </div>
          <ScoreBar label="Action approval rate" value={97} sub="788 of 814 accepted by humans"/>
          <ScoreBar label="Hallucination rate" value={3} max={100} color="var(--terra)" sub="lower is better · 26 of 814 retracted"/>
          <ScoreBar label="Avg human review time" value={48} max={100} color="var(--gold)" sub="48s · auto-approved if &lt; 30s on low-risk"/>
        </div>
      </div>

      <div style={{ padding: "0 36px 18px", display: "grid", gridTemplateColumns: "2fr 1fr", gap: 28 }}>
        <div>
          <SectionHeader n="3">Lifecycle · trust timeline</SectionHeader>
          <TrustTimeline range="aug 2025 → may 2026" events={[
            { x: 0.00, type: "join",      label: "deployed" },
            { x: 0.18, type: "audit",     label: "scope review" },
            { x: 0.32, type: "milestone", label: "100 actions" },
            { x: 0.46, type: "key",       label: "weights pinned" },
            { x: 0.58, type: "sanction",  label: "1 retract" },
            { x: 0.70, type: "audit",     label: "re-audited" },
            { x: 0.86, type: "milestone", label: "v3.2" },
            { x: 0.98, type: "milestone", label: "800 actions" },
          ]}/>
        </div>
        <div>
          <SectionHeader n="4">Operator chain</SectionHeader>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <ChainRow level="0" who="@cartograph" role="agent · this" pri/>
            <ChainRow level="1" who="@harbor" role="operator · authored prompt"/>
            <ChainRow level="2" who="anthropic" role="model provider · signed weights"/>
          </div>
          <div style={{ marginTop: 10, padding: 10, background: "var(--bg-2)", borderRadius: 8, fontSize: 11, color: "var(--mute)", lineHeight: 1.5 }}>
            Sanctions on the agent flow upward to the operator. Sanctions on the operator do not auto-revoke the agent.
          </div>
        </div>
      </div>
    </Passport>
  );
};

const CapRow = ({ name, risk, note }) => {
  const cfg = risk === "high" ? { c: "var(--terra-2)", label: "DENY" }
            : risk === "med" ? { c: "var(--gold)", label: "MED" }
            : { c: "var(--sage-2)", label: "OK" };
  const denied = note.startsWith("DENIED");
  return (
    <div style={{
      padding: "8px 10px", border: "1px solid var(--line)", borderRadius: 8,
      background: "var(--paper)",
      opacity: denied ? 0.65 : 1,
      display: "flex", alignItems: "center", gap: 8,
    }}>
      <span className="mono" style={{ fontSize: 9, fontWeight: 700, color: cfg.c, padding: "2px 6px", borderRadius: 4,
        background: "color-mix(in oklab, " + cfg.c + " 12%, var(--paper))", border: "1px solid color-mix(in oklab," + cfg.c + " 25%, var(--line))" }}>{cfg.label}</span>
      <span className="mono" style={{ fontSize: 11.5, color: denied ? "var(--mute)" : "var(--ink)", textDecoration: denied ? "line-through" : "none" }}>{name}</span>
      <span style={{ marginLeft: "auto", fontSize: 10, color: "var(--mute)" }}>{note}</span>
    </div>
  );
};

const ChainRow = ({ level, who, role, pri }) => (
  <div style={{
    display: "grid", gridTemplateColumns: "20px auto 1fr", gap: 10, alignItems: "center",
    padding: "8px 10px", border: "1px solid " + (pri ? "var(--ink)" : "var(--line)"),
    borderRadius: 8, background: pri ? "color-mix(in oklab, var(--ink) 5%, var(--paper))" : "var(--paper)",
  }}>
    <span className="mono" style={{ fontSize: 10, color: "var(--mute)" }}>L{level}</span>
    <Avatar name={who} size={20}/>
    <div>
      <span className="mono" style={{ fontSize: 12, fontWeight: 600 }}>{who}</span>
      <span style={{ fontSize: 11, color: "var(--mute)", marginLeft: 8 }}>{role}</span>
    </div>
  </div>
);

window.ProfileV3 = ProfileV3;
window.CapRow = CapRow;
window.ChainRow = ChainRow;
