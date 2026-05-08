// V1 — Editorial Index
// The canonical search results page. Filter rail left, list center, expanded
// "Why this rank?" panel right for the focused result.

const V1Editorial = () => {
  const [focusId, setFocusId] = React.useState("r1");
  const [tab, setTab] = React.useState("all");
  const focus = SAMPLE.results.find(r => r.id === focusId) || SAMPLE.results[0];

  return (
    <div className="cairn-app" style={{ width: 1440, minHeight: 1100, background: "var(--bg)" }}>
      <TopNav>
        <div style={{ width: 520 }}>
          <NLBar value="active rust libraries for postgres migrations" hint="Semantic · 8,412 results across repos, code, docs, packages, people" />
        </div>
      </TopNav>

      {/* Result-type tabs */}
      <div style={{
        display: "flex", alignItems: "center", padding: "0 28px",
        borderBottom: "1px solid var(--line)", gap: 4, background: "var(--bg)",
      }}>
        {[
          ["all","All", 8412],
          ["repo","Repos", 1820],
          ["code","Code", 4904],
          ["doc","Docs", 612],
          ["pkg","Packages", 408],
          ["app","Marketplace", 71],
          ["user","People", 597],
        ].map(([k, label, n]) => (
          <button key={k} onClick={() => setTab(k)} style={{
            padding: "12px 14px", fontSize: 13,
            color: tab === k ? "var(--ink)" : "var(--mute)",
            fontWeight: tab === k ? 600 : 500,
            borderBottom: tab === k ? "2px solid var(--terra)" : "2px solid transparent",
            marginBottom: -1,
            display: "inline-flex", alignItems: "center", gap: 6,
          }}>
            {k !== "all" && <EntityIcon kind={k} size={14} />}
            {label}
            <span className="tnum" style={{ fontSize: 11, color: "var(--mute-2)", fontWeight: 500 }}>{n.toLocaleString()}</span>
          </button>
        ))}
        <div style={{ flex: 1 }} />
        <div style={{ display: "flex", gap: 8, padding: "8px 0" }}>
          <IconBtn name="layers" label="Sort: Relevance" />
          <IconBtn name="bell" label="Subscribe" />
          <IconBtn name="bookmark" label="Save search" />
          <IconBtn name="share" label="Share" />
        </div>
      </div>

      {/* Body — 3 cols */}
      <div style={{ display: "grid", gridTemplateColumns: "260px 1fr 380px", minHeight: 900 }}>
        {/* Filter rail */}
        <aside style={{ borderRight: "1px solid var(--line)", background: "var(--bg)" }}>
          <FacetGroup title="Trust" action={<button style={{ fontSize: 11, color: "var(--mute)" }}>Reset</button>}>
            <FacetRow label="Verified publisher" count={1240} checked onClick={() => {}} />
            <FacetRow label="Security audited" count={388} checked onClick={() => {}} />
            <FacetRow label="Reproducible build" count={612} onClick={() => {}} />
            <FacetRow label="Actively maintained" count={2104} checked onClick={() => {}} />
            <FacetRow label="License clarity" count={3201} onClick={() => {}} />
            <FacetRow label="Used at scale" count={92} onClick={() => {}} />
          </FacetGroup>
          <FacetGroup title="Language">
            <FacetRow label="Rust" count={1402} dot={<span style={{ width: 8, height: 8, borderRadius: 999, background: LANG.rs }} />} checked />
            <FacetRow label="TypeScript" count={2811} dot={<span style={{ width: 8, height: 8, borderRadius: 999, background: LANG.ts }} />} />
            <FacetRow label="Go" count={812} dot={<span style={{ width: 8, height: 8, borderRadius: 999, background: LANG.go }} />} />
            <FacetRow label="Python" count={1090} dot={<span style={{ width: 8, height: 8, borderRadius: 999, background: LANG.py }} />} />
            <FacetRow label="Swift" count={141} dot={<span style={{ width: 8, height: 8, borderRadius: 999, background: LANG.swift }} />} />
          </FacetGroup>
          <FacetGroup title="License">
            <FacetRow label="Permissive (MIT, Apache, BSD)" count={5102} checked />
            <FacetRow label="Copyleft (GPL, AGPL)" count={912} />
            <FacetRow label="Source-available" count={188} />
          </FacetGroup>
          <FacetGroup title="Activity">
            <FacetRow label="Updated this week" count={612} checked />
            <FacetRow label="Updated this month" count={1840} />
            <FacetRow label="≥ 5 contributors" count={920} />
          </FacetGroup>
          <FacetGroup title="Stars">
            <div style={{ padding: "0 4px" }}>
              <input type="range" min="0" max="100" defaultValue="22" style={{ width: "100%", accentColor: "var(--terra)" }} />
              <div className="mono" style={{ display: "flex", justifyContent: "space-between", color: "var(--mute)", marginTop: 4 }}>
                <span>≥ 250</span><span>any</span>
              </div>
            </div>
          </FacetGroup>
        </aside>

        {/* Result list */}
        <main style={{ padding: "20px 24px" }}>
          {/* Ranking summary header */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
            <div style={{ fontSize: 12, color: "var(--mute)" }}>
              Showing <span className="tnum" style={{ color: "var(--ink)" }}>1–24</span> of <span className="tnum" style={{ color: "var(--ink)" }}>8,412</span> · ranked by semantic match + trust
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <span className="chip terra"><I name="filter" size={11}/> 4 filters</span>
              <button className="chip ghost"><I name="x" size={10}/> clear</button>
            </div>
          </div>

          {/* Featured result */}
          <FeaturedResult r={SAMPLE.results[0]} active={focusId === "r1"} onSelect={() => setFocusId("r1")} />

          {/* Other results */}
          {SAMPLE.results.slice(1).map(r => (
            <ListResult key={r.id} r={r} active={focusId === r.id} onSelect={() => setFocusId(r.id)} />
          ))}

          <div style={{ display: "flex", justifyContent: "center", padding: "20px 0" }}>
            <button className="chip" style={{ padding: "8px 16px" }}>Load more · 8,388 remaining</button>
          </div>
        </main>

        {/* Why this rank panel */}
        <aside style={{ borderLeft: "1px solid var(--line)", padding: "20px 22px", background: "var(--bg-2)" }}>
          <WhyPanel r={focus} />
        </aside>
      </div>
    </div>
  );
};

// ---- Featured result (full card) ----
const FeaturedResult = ({ r, active, onSelect }) => (
  <article onClick={onSelect} style={{
    padding: "22px 24px", marginBottom: 14,
    background: "var(--paper)",
    border: "1px solid " + (active ? "var(--terra)" : "var(--line)"),
    borderRadius: 14,
    boxShadow: active ? "0 0 0 4px color-mix(in oklab, var(--terra) 12%, transparent)" : "none",
    cursor: "pointer",
    display: "grid", gridTemplateColumns: "1fr 130px", gap: 24,
  }}>
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
        <span className="chip terra"><EntityIcon kind="repo" size={11}/> Repository</span>
        <span className="mono" style={{ color: "var(--mute)" }}>top match · 94%</span>
      </div>
      <h2 className="display" style={{ fontSize: 26, fontWeight: 600, margin: "4px 0 8px", letterSpacing: "-0.02em" }}>
        <span style={{ color: "var(--mute)" }}>shoreline / </span><span>drift</span>
      </h2>
      <p style={{ fontSize: 14, lineHeight: 1.55, color: "var(--ink-2)", margin: "0 0 14px", maxWidth: 600 }}>
        Lightweight migration runner for Postgres + SQLite. Zero deps, idempotent by default, friendly errors with example fixes. <span className="lnk">Maintained by Shoreline Labs</span>.
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 14 }}>
        {r.trust.map(t => <TrustChip key={t} kind={t} />)}
      </div>
      <div style={{ display: "flex", gap: 18, fontSize: 12, color: "var(--mute)", alignItems: "center" }}>
        <LangDot lang="rs" />
        <span><I name="star" size={11} sw={2}/> <span className="tnum" style={{ color: "var(--ink-2)" }}>{r.stars.toLocaleString()}</span></span>
        <span><I name="fork" size={11} sw={2}/> <span className="tnum" style={{ color: "var(--ink-2)" }}>{r.forks}</span></span>
        <span><I name="users" size={11} sw={2}/> <span className="tnum" style={{ color: "var(--ink-2)" }}>{r.contribs}</span> contribs</span>
        <span><I name="clock" size={11} sw={2}/> updated {r.updated}</span>
      </div>
    </div>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", justifyContent: "space-between", gap: 12 }}>
      <CodeShape shape={r.shape} size={104} color="var(--ink)" muted="var(--line-2)" />
      <div style={{ width: "100%" }}>
        <div className="mono" style={{ color: "var(--mute)", fontSize: 10, marginBottom: 2 }}>commits · 12mo</div>
        <Sparkline data={r.activity} w={130} h={26} stroke="var(--terra)" />
      </div>
    </div>
  </article>
);

// ---- Compact list row ----
const ListResult = ({ r, active, onSelect }) => (
  <article onClick={onSelect} style={{
    padding: "16px 20px", marginBottom: 10,
    background: "var(--paper)",
    border: "1px solid " + (active ? "var(--terra)" : "var(--line)"),
    borderRadius: 10,
    cursor: "pointer",
    display: "grid", gridTemplateColumns: r.kind === "code" ? "1fr 110px" : "1fr 100px", gap: 18,
    alignItems: "center",
  }}>
    <div style={{ minWidth: 0 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
        <span className="chip"><EntityIcon kind={r.kind} size={11}/> {ENTITY[r.kind].label}</span>
        <span className="mono" style={{ color: "var(--mute)", fontSize: 10 }}>match {Math.round(r.reasons.match*100)}%</span>
        {r.kind === "user" && <span className="chip sage"><span className="dot" /> online</span>}
      </div>
      <h3 className="display" style={{
        fontSize: 17, fontWeight: 600, margin: "2px 0 4px",
        letterSpacing: "-0.015em",
        fontFamily: r.kind === "code" ? "var(--font-mono)" : "var(--font-display)",
      }}>{r.name}</h3>
      <p style={{ fontSize: 13, color: "var(--ink-2)", margin: "0 0 8px", lineHeight: 1.5,
                  fontFamily: r.kind === "code" ? "var(--font-mono)" : "var(--font-body)",
                  fontSize: r.kind === "code" ? 12 : 13,
                  maxWidth: 620, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{r.blurb}</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 5, alignItems: "center" }}>
        {r.trust.slice(0, 4).map(t => <TrustChip key={t} kind={t} />)}
        {r.lang && <LangDot lang={r.lang} />}
        {r.stars > 0 && <span style={{ fontSize: 11, color: "var(--mute)" }}><I name="star" size={10} sw={2}/> <span className="tnum" style={{ color: "var(--ink-2)" }}>{r.stars.toLocaleString()}</span></span>}
        <span style={{ fontSize: 11, color: "var(--mute)" }}>· {r.updated}</span>
      </div>
    </div>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
      {r.kind === "user"
        ? <Avatar name={r.name} size={56} />
        : <CodeShape shape={r.shape} size={64} />
      }
      {r.activity?.length > 0 && <Sparkline data={r.activity} w={92} h={20} stroke={active ? "var(--terra)" : "var(--sage)"} />}
    </div>
  </article>
);

// ---- Why this rank panel ----
const WhyPanel = ({ r }) => {
  const reasons = [
    { k: "match", label: "Semantic match", note: '"postgres migration runner" → embedding cosine 0.94' },
    { k: "trust", label: "Trust signals", note: r.trust.length + " of 8 trust labels present" },
    { k: "freshness", label: "Freshness", note: "last commit " + r.updated },
    { k: "popularity", label: "Community", note: r.stars ? r.stars.toLocaleString() + " stars · " + r.contribs + " contributors" : r.contribs + " contributors" },
  ];

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
        <div className="display" style={{ fontSize: 13, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--mute)" }}>
          Why this rank
        </div>
        <button className="chip ghost"><I name="x" size={10}/></button>
      </div>

      <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 4 }}>
        <span className="display tnum" style={{ fontSize: 38, fontWeight: 600, letterSpacing: "-0.03em" }}>{Math.round(r.reasons.match*100)}</span>
        <span className="mono" style={{ color: "var(--mute)" }}>/100 composite</span>
      </div>
      <div style={{ fontSize: 13, color: "var(--ink-2)", marginBottom: 18, lineHeight: 1.5 }}>
        {r.name.split("/")[1]?.trim() || r.name} ranks #1 for this query because of strong semantic match and 5 verified trust signals.
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 22 }}>
        {reasons.map(rs => (
          <div key={rs.k}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
              <span style={{ color: "var(--ink-2)", fontWeight: 500 }}>{rs.label}</span>
              <span className="tnum" style={{ color: "var(--ink)" }}>{Math.round(r.reasons[rs.k]*100)}</span>
            </div>
            <div style={{ height: 4, background: "var(--bg-3)", borderRadius: 999, overflow: "hidden" }}>
              <div style={{
                height: "100%", width: (r.reasons[rs.k]*100) + "%",
                background: rs.k === "match" ? "var(--terra)" : "var(--sage)",
                borderRadius: 999,
              }} />
            </div>
            <div style={{ fontSize: 11, color: "var(--mute)", marginTop: 4 }}>{rs.note}</div>
          </div>
        ))}
      </div>

      <div className="hairline-t" style={{ paddingTop: 16, marginBottom: 18 }}>
        <div className="display" style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--mute)", marginBottom: 10 }}>
          Trust ledger
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
          {Object.keys(TRUST).map(k => {
            const has = r.trust.includes(k);
            return (
              <div key={k} style={{
                display: "flex", alignItems: "center", gap: 6,
                fontSize: 11, fontWeight: 500,
                color: has ? "var(--sage-2)" : "var(--mute-2)",
              }}>
                <span style={{
                  width: 14, height: 14, borderRadius: 4,
                  background: has ? "color-mix(in oklab, var(--sage) 22%, var(--paper))" : "transparent",
                  border: "1px solid " + (has ? "color-mix(in oklab, var(--sage) 50%, var(--line))" : "var(--line)"),
                  display: "inline-flex", alignItems: "center", justifyContent: "center",
                }}>
                  {has ? <I name="check" size={9} sw={3} style={{ color: "var(--sage-2)" }} /> : <I name="minus" size={9} style={{ color: "var(--mute-2)" }}/>}
                </span>
                {TRUST[k].label}
              </div>
            );
          })}
        </div>
      </div>

      <div className="hairline-t" style={{ paddingTop: 16 }}>
        <div className="display" style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--mute)", marginBottom: 10 }}>
          Code shape
        </div>
        <div style={{
          display: "flex", alignItems: "center", gap: 14,
          padding: 12, border: "1px solid var(--line)", borderRadius: 10, background: "var(--paper)"
        }}>
          <CodeShape shape={r.shape} size={68} color="var(--ink)" muted="var(--line-2)" />
          <div style={{ fontSize: 11, color: "var(--mute)", lineHeight: 1.5 }}>
            <div style={{ color: "var(--ink-2)", fontWeight: 600, marginBottom: 2 }}>Tree, depth 3</div>
            14 modules · 6 leaves · low coupling. Public API surface: <span className="mono" style={{ color: "var(--ink)" }}>23 fns</span>.
          </div>
        </div>
      </div>

      <div style={{ display: "flex", gap: 8, marginTop: 18 }}>
        <button style={{
          flex: 1, padding: "10px 14px", borderRadius: 10,
          background: "var(--ink)", color: "var(--bg)",
          fontSize: 13, fontWeight: 600,
          display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 6,
        }}>Open <I name="arrow_right" size={13}/></button>
        <button className="chip" style={{ padding: "10px 12px" }}><I name="pin" size={12}/></button>
        <button className="chip" style={{ padding: "10px 12px" }}><I name="bell" size={12}/></button>
      </div>
    </div>
  );
};

window.V1Editorial = V1Editorial;
