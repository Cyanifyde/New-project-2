// V7 — Agent-heavy: agents have their own "lane", post receipts inline
const AGENT_MSGS = [
  { author: "Mira Okafor", role: "steward", t: "11:00", body: ["@releaser please cut a candidate build from main with the pin to ", { code: "0.18.3-rc1" }, " — i want to test against drift-cli before we tag."] },
  { author: "@releaser", agent: true, t: "11:00", body: ["on it. building from ", { code: "main@a82c91" }, "…"], 
    attachments: [{ kind: "run", id: "run-94c3", title: "build · 0.18.3-rc1", status: "running · step 3/7", dur: "00:42" }] },
  { author: "@releaser", agent: true, t: "11:04", body: ["build green. artifacts: ", { code: "drift-0.18.3-rc1.tar.gz" }, ", ", { code: "drift-cli-0.18.3-rc1" }, "."],
    attachments: [{ kind: "receipt", hash: "BLD7", what: "build artifact published", signer: "@releaser" }] },
  { author: "Devi Krishnan", role: "steward", t: "11:08", body: ["@auditor diff the SBOM against 0.18.2 and flag anything new."] },
  { author: "@auditor", agent: true, t: "11:08", body: ["scanning ", { code: "0.18.3-rc1" }, "…"] },
  { author: "@auditor", agent: true, t: "11:11", body: ["delta: 1 transitive bump (", { code: "ring 0.17.7 → 0.17.8" }, "), 0 new direct deps, 0 license changes. CVE check clean."],
    attachments: [{ kind: "receipt", hash: "AUD3", what: "SBOM diff · 0.18.2 → rc1", signer: "@auditor" }],
    highlight: true },
  { author: "Mira Okafor", role: "steward", t: "11:13", body: ["nice. @docs-bot regenerate changelog draft from #406 + #404."] },
  { author: "@docs-bot", agent: true, t: "11:14", body: ["draft saved to ", { code: "CHANGELOG.md" }, ". diff opened as patch ", { mention: "#414" }, "."],
    attachments: [{ kind: "patch", id: "#414", title: "changelog · v0.18.3", author: "@docs-bot", state: "review" }] },
];

const RoomV7 = () => (
  <div className="cairn-app" style={{ width: 1280, height: 880, background: "var(--bg)", display: "flex" }}>
    <ChannelSidebar/>
    <section style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
      <RoomHeader ext={
        <ActionBtn><I name="sparkles" size={10}/> 3 agents</ActionBtn>
      }/>
      <div style={{ flex: 1, overflow: "hidden", paddingTop: 4, position: "relative" }}>
        {/* "agent lane" stripe along the right edge of message column */}
        <div style={{ position: "absolute", left: 56, top: 0, bottom: 0, width: 2,
          background: "repeating-linear-gradient(180deg, var(--line) 0 4px, transparent 4px 8px)" }}/>
        <DayDivider label="Today · Thu, May 8 · release day"/>
        {AGENT_MSGS.map((m, i) => <Message key={i} m={m}/>)}
      </div>
      <Composer placeholder="Message #general · type @ to mention an agent"/>
    </section>
    {/* Agent rail */}
    <aside style={{ width: 264, background: "var(--paper)", borderLeft: "1px solid var(--line)" }}>
      <div style={{ padding: "14px 16px", borderBottom: "1px solid var(--line)" }}>
        <div className="display" style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--mute)" }}>Agents in room · 3 live</div>
      </div>
      {[
        { n: "@releaser", role: "release engineer", busy: "building 0.18.3-rc1", live: true,  perm: "build · publish · sign", trust: "verified" },
        { n: "@auditor",  role: "SBOM + license",   busy: "diffing artifacts",    live: true,  perm: "read · audit · sign",   trust: "verified" },
        { n: "@docs-bot", role: "docs + changelog", busy: "drafting changelog",   live: true,  perm: "patch · docs",          trust: "verified" },
      ].map(a => (
        <div key={a.n} style={{ padding: "12px 16px", borderBottom: "1px solid var(--line)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
            <AgentBadge name={a.n}/>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 12.5, fontWeight: 600 }}>{a.n}</div>
              <div className="mono" style={{ fontSize: 10, color: "var(--mute)" }}>{a.role}</div>
            </div>
            {a.live && <span style={{ width: 8, height: 8, borderRadius: 999, background: "var(--terra)",
              boxShadow: "0 0 0 0 var(--terra)", animation: "pulse 1.6s ease-out infinite" }}/>}
          </div>
          <div style={{ fontSize: 11, color: "var(--ink-2)", marginBottom: 6 }}>{a.busy}</div>
          <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
            <span className="chip ghost mono" style={{ fontSize: 9 }}>{a.perm}</span>
          </div>
        </div>
      ))}
      <div style={{ padding: "14px 16px" }}>
        <div className="display" style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--mute)", marginBottom: 8 }}>Agent receipts · last hour</div>
        <ReceiptsRibbon receipts={[
          { t: "11:00", what: "@releaser build queued", hash: "R·9LX0", color: "var(--terra)" },
          { t: "11:04", what: "build artifact",         hash: "R·BLD7", color: "var(--terra-2)" },
          { t: "11:11", what: "@auditor SBOM diff",     hash: "R·AUD3", color: "var(--sage)" },
          { t: "11:14", what: "@docs-bot patch #414",   hash: "R·DOC4", color: "var(--gold)" },
        ]}/>
        <ActionBtn style={{ marginTop: 12, width: "100%", justifyContent: "center" }}>
          <I name="audit" size={10}/> Open agent ledger
        </ActionBtn>
      </div>
    </aside>
  </div>
);
window.RoomV7 = RoomV7;
