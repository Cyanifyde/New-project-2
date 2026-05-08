// V3 — Ask (semantic / conversational discovery)
// Hero: large NL query bar. Below: AI synthesis card. Then results grouped
// by entity type with section headers and trust ledger.

const V3Ask = () => {
  const groups = [
    { kind: "repo", label: "Repositories", n: 1820, ids: ["r1", "r3"] },
    { kind: "pkg", label: "Packages", n: 408, ids: ["r2"] },
    { kind: "code", label: "Code matches", n: 4904, ids: ["r7"] },
    { kind: "doc", label: "Docs & guides", n: 612, ids: ["r4"] },
    { kind: "user", label: "People who maintain this", n: 24, ids: ["r5"] },
  ];
  const byId = Object.fromEntries(SAMPLE.results.map(r => [r.id, r]));

  return (
    <div className="cairn-app" style={{ width: 1440, minHeight: 1100, background: "var(--bg)" }}>
      <TopNav />

      {/* Hero query */}
      <section style={{ padding: "44px 64px 28px", background: "var(--bg)", borderBottom: "1px solid var(--line)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14, color: "var(--mute)", fontSize: 12 }}>
          <I name="sparkles" size={13} style={{ color: "var(--terra)" }} />
          <span className="mono">cairn / ask</span>
          <span>·</span>
          <span>your question, answered with sources</span>
        </div>

        <h1 className="display" style={{
          fontSize: 38, fontWeight: 600, letterSpacing: "-0.025em",
          margin: "0 0 6px", lineHeight: 1.15, color: "var(--ink)", maxWidth: 1100,
        }}>
          What's the most-trusted Rust library for running idempotent Postgres migrations in serverless?
        </h1>
        <div style={{ display: "flex", alignItems: "center", gap: 10, color: "var(--mute)", fontSize: 12, marginTop: 12 }}>
          <span className="chip terra"><span className="dot" />parsed</span>
          <span><b style={{ color: "var(--ink)" }}>language:</b> rust</span>
          <span><b style={{ color: "var(--ink)" }}>topic:</b> postgres-migrations</span>
          <span><b style={{ color: "var(--ink)" }}>property:</b> idempotent</span>
          <span><b style={{ color: "var(--ink)" }}>context:</b> serverless</span>
          <span style={{ marginLeft: "auto" }} className="mono">cosine search · 32ms · 8,412 candidates</span>
        </div>
      </section>

      {/* AI synthesis */}
      <section style={{ padding: "26px 64px 34px" }}>
        <div style={{
          display: "grid", gridTemplateColumns: "1fr 360px", gap: 24,
          padding: 26, borderRadius: 16,
          background: "color-mix(in oklab, var(--terra) 5%, var(--paper))",
          border: "1px solid color-mix(in oklab, var(--terra) 35%, var(--line))",
        }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <span className="chip terra"><I name="sparkles" size={11}/> Synthesis</span>
              <span className="chip ghost"><I name="audit" size={11}/> 6 sources cited</span>
              <span className="chip ghost mono">draft · check sources</span>
            </div>
            <p className="display" style={{
              fontSize: 19, lineHeight: 1.5, color: "var(--ink)", margin: "0 0 12px",
              fontWeight: 400, letterSpacing: "-0.01em",
            }}>
              <b style={{ fontWeight: 600 }}>shoreline / drift</b> <Cite n={1}/> is the strongest match — actively maintained, security-audited, and explicitly designed for serverless cold-start with idempotent transactions <Cite n={2}/>. <b style={{ fontWeight: 600 }}>refinery</b> <Cite n={3}/> is the historical default and remains popular, but lacks the reproducible-build guarantee Cairn flags as required for your audited orgs <Cite n={4}/>.
            </p>
            <p style={{ fontSize: 14, color: "var(--ink-2)", lineHeight: 1.6, margin: "0 0 14px" }}>
              For SQLite parity in the same codebase, drift's <span className="mono" style={{ color: "var(--ink)" }}>Backend</span> trait covers both engines without a second dependency. If you need declarative SQL files instead of programmatic up/down hooks, see <span className="lnk">Atlas › Federation overview</span> <Cite n={5}/>.
            </p>
            <div style={{ display: "flex", gap: 8 }}>
              <button style={{
                padding: "9px 14px", borderRadius: 8, fontSize: 13, fontWeight: 600,
                background: "var(--ink)", color: "var(--bg)",
                display: "inline-flex", alignItems: "center", gap: 6,
              }}>Refine answer <I name="arrow_right" size={12}/></button>
              <IconBtn name="bookmark" label="Save thread" />
              <IconBtn name="share" label="Share" />
              <IconBtn name="flag" label="Flag" />
            </div>
          </div>

          {/* Right: confidence + sources strip */}
          <div style={{
            background: "var(--paper)", border: "1px solid var(--line)",
            borderRadius: 12, padding: 16,
          }}>
            <div className="display" style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--mute)", marginBottom: 10 }}>
              Confidence
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginBottom: 12 }}>
              <span className="display tnum" style={{ fontSize: 32, fontWeight: 600, letterSpacing: "-0.025em" }}>High</span>
              <span className="mono" style={{ color: "var(--mute)" }}>· 0.86</span>
            </div>
            <div style={{ height: 6, background: "var(--bg-3)", borderRadius: 999, marginBottom: 4 }}>
              <div style={{ width: "86%", height: "100%", background: "var(--sage)", borderRadius: 999 }} />
            </div>
            <div style={{ fontSize: 11, color: "var(--mute)", marginBottom: 18 }}>
              5 of 6 sources are verified publishers. 1 source is older than 6 months.
            </div>

            <div className="display" style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--mute)", marginBottom: 10 }}>
              Sources
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {[
                ["1","shoreline / drift", "repo"],
                ["2","drift › docs/serverless.md", "doc"],
                ["3","rust-db / refinery", "repo"],
                ["4","Audit log · 2026-03", "doc"],
                ["5","Atlas › Federation overview", "doc"],
                ["6","@devi · sysadmin notes", "user"],
              ].map(([n, label, k]) => (
                <div key={n} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "var(--ink-2)" }}>
                  <span style={{
                    width: 18, height: 18, borderRadius: 5,
                    background: "var(--bg-3)", color: "var(--ink)",
                    display: "inline-flex", alignItems: "center", justifyContent: "center",
                    fontSize: 10, fontWeight: 700, fontFamily: "var(--font-mono)",
                  }}>{n}</span>
                  <EntityIcon kind={k} size={12} />
                  <span style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Grouped results */}
      <section style={{ padding: "0 64px 60px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 18 }}>
          <h2 className="display" style={{ fontSize: 16, fontWeight: 600, margin: 0, letterSpacing: "-0.01em" }}>
            Grounded in <span className="tnum">{SAMPLE.results.length}</span> results across <span className="tnum">5</span> kinds
          </h2>
          <div style={{ flex: 1, height: 1, background: "var(--line)" }} />
          <div style={{ display: "flex", gap: 8 }}>
            <IconBtn name="layers" label="Group by kind" active />
            <IconBtn name="bell" label="Re-ask weekly" />
            <IconBtn name="diff" label="Compare with last week" />
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 30 }}>
          {groups.map(g => (
            <div key={g.kind}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 12 }}>
                <EntityIcon kind={g.kind} size={16} />
                <h3 className="display" style={{ fontSize: 16, fontWeight: 600, margin: 0, letterSpacing: "-0.01em" }}>{g.label}</h3>
                <span className="mono" style={{ color: "var(--mute)" }}>{g.n.toLocaleString()} total</span>
                <div style={{ flex: 1 }} />
                <a className="lnk" style={{ fontSize: 12 }}>see all <I name="arrow_right" size={11} sw={2}/></a>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: g.ids.length === 1 ? "1fr" : "1fr 1fr", gap: 12 }}>
                {g.ids.map(id => <AskCard key={id} r={byId[id]} />)}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const Cite = ({ n }) => (
  <sup style={{
    display: "inline-flex", alignItems: "center", justifyContent: "center",
    minWidth: 16, height: 16, padding: "0 4px",
    borderRadius: 4, marginLeft: 2,
    background: "var(--terra)", color: "#fff",
    fontSize: 9.5, fontWeight: 700, fontFamily: "var(--font-mono)",
    verticalAlign: "super",
  }}>{n}</sup>
);

const AskCard = ({ r }) => (
  <article style={{
    padding: "16px 18px",
    background: "var(--paper)", border: "1px solid var(--line)", borderRadius: 12,
    display: "grid", gridTemplateColumns: r.kind === "user" ? "auto 1fr auto" : "1fr 80px", gap: 16, alignItems: "center",
  }}>
    {r.kind === "user" && <Avatar name={r.name} size={48} />}
    <div style={{ minWidth: 0 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
        <h3 className="display" style={{
          fontSize: 16, fontWeight: 600, margin: 0,
          fontFamily: r.kind === "code" ? "var(--font-mono)" : "var(--font-display)",
          letterSpacing: r.kind === "code" ? 0 : "-0.015em",
        }}>{r.name}</h3>
      </div>
      <p style={{ fontSize: 13, color: "var(--ink-2)", margin: "0 0 8px", lineHeight: 1.5,
                  fontFamily: r.kind === "code" ? "var(--font-mono)" : "var(--font-body)",
                  whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{r.blurb}</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 5, alignItems: "center" }}>
        {r.trust.slice(0,4).map(t => <TrustChip key={t} kind={t} />)}
        {r.lang && <LangDot lang={r.lang} />}
        <span style={{ fontSize: 11, color: "var(--mute)" }}>· {r.updated}</span>
      </div>
    </div>
    {r.kind !== "user" && (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
        <CodeShape shape={r.shape} size={50} />
        {r.activity?.length > 0 && <Sparkline data={r.activity} w={70} h={16} stroke="var(--sage)" />}
      </div>
    )}
    {r.kind === "user" && (
      <button className="chip" style={{ padding: "8px 12px" }}>Follow</button>
    )}
  </article>
);

window.V3Ask = V3Ask;
