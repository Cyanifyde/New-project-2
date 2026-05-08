// V4 — Compare drawer
// Pin 2-3 results into a side-by-side compare tray. Trust labels, sparklines,
// code-shape diagrams aligned in rows for direct comparison.

const V4Compare = () => {
  const pins = ["r1", "r2", "r3"];
  const byId = Object.fromEntries(SAMPLE.results.map(r => [r.id, r]));
  const cards = pins.map(id => byId[id]);

  // Comparison rows
  const rows = [
    { k: "shape", label: "Code shape" },
    { k: "spark", label: "Activity · 12mo" },
    { k: "stars", label: "Stars" },
    { k: "contribs", label: "Contributors" },
    { k: "lang", label: "Language" },
    { k: "license", label: "License" },
    { k: "match", label: "Semantic match" },
    { k: "freshness", label: "Freshness" },
    { k: "trust_score", label: "Trust score" },
    { k: "deps", label: "Direct deps" },
    { k: "size", label: "Code size" },
    { k: "first", label: "First commit" },
  ];

  const data = {
    r1: { stars: "14,320", contribs: "47", lang: "Rust", license: "MIT", match: 94, freshness: 88, trust_score: 91, deps: "0", size: "12.4k LOC", first: "Jul 2023" },
    r2: { stars: "8,201",  contribs: "24", lang: "TypeScript", license: "Apache-2.0", match: 86, freshness: 92, trust_score: 84, deps: "4", size: "8.1k LOC", first: "Mar 2024" },
    r3: { stars: "3,104",  contribs: "9",  lang: "TypeScript", license: "MIT", match: 81, freshness: 78, trust_score: 62, deps: "11", size: "22.7k LOC", first: "Sep 2022" },
  };

  // best-in-row markers
  const winners = {
    stars: "r1", contribs: "r1", match: "r1", freshness: "r2",
    trust_score: "r1", deps: "r1", size: "r2",
  };

  return (
    <div className="cairn-app" style={{ width: 1440, minHeight: 1100, background: "var(--bg)" }}>
      <TopNav />

      {/* Breadcrumb */}
      <div style={{ padding: "16px 28px 0", display: "flex", alignItems: "center", gap: 10, fontSize: 12, color: "var(--mute)" }}>
        <a className="lnk">Discover</a>
        <I name="chevron_r" size={11}/>
        <a className="lnk">postgres migrations</a>
        <I name="chevron_r" size={11}/>
        <span style={{ color: "var(--ink)", fontWeight: 600 }}>Compare 3 results</span>
        <span style={{ flex: 1 }} />
        <span className="mono">cairn.is/c/h7n4-q12d</span>
        <button className="chip" style={{ padding: "6px 10px" }}><I name="share" size={11}/> Share</button>
      </div>

      {/* Page title */}
      <div style={{ padding: "14px 28px 22px", display: "flex", alignItems: "flex-end", justifyContent: "space-between", borderBottom: "1px solid var(--line)" }}>
        <div>
          <h1 className="display" style={{ fontSize: 30, fontWeight: 600, letterSpacing: "-0.025em", margin: 0 }}>
            Side by side
          </h1>
          <div style={{ color: "var(--mute)", fontSize: 13, marginTop: 4 }}>
            Pinned from your search · trust labels and code shape aligned for review.
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <IconBtn name="diff" label="Show only differences" />
          <IconBtn name="plus" label="Add to compare" />
          <IconBtn name="bookmark" label="Save comparison" />
        </div>
      </div>

      {/* Compare grid */}
      <div style={{ padding: "26px 28px 60px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "180px repeat(3, 1fr)", gap: 0, border: "1px solid var(--line)", borderRadius: 14, overflow: "hidden", background: "var(--paper)" }}>
          {/* header row */}
          <div style={{ padding: 22, background: "var(--bg-2)" }}>
            <div className="mono" style={{ color: "var(--mute)", fontSize: 10, marginBottom: 8 }}>03 PINNED</div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--ink-2)", fontSize: 12 }}>
              <I name="pin" size={12} style={{ color: "var(--terra)" }} />
              drag to reorder
            </div>
          </div>
          {cards.map((r, i) => (
            <div key={r.id} style={{
              padding: 22,
              background: i === 0 ? "color-mix(in oklab, var(--terra) 6%, var(--paper))" : "var(--paper)",
              borderLeft: "1px solid var(--line)",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                <span className="chip"><EntityIcon kind={r.kind} size={11}/> {ENTITY[r.kind].label}</span>
                {i === 0 && <span className="chip terra"><I name="star" size={10} sw={2}/> Top match</span>}
              </div>
              <h3 className="display" style={{ fontSize: 19, fontWeight: 600, margin: "2px 0 6px", letterSpacing: "-0.018em" }}>{r.name}</h3>
              <p style={{ fontSize: 12, color: "var(--mute)", margin: "0 0 12px", lineHeight: 1.5 }}>{r.blurb}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                {r.trust.slice(0,5).map(t => <TrustChip key={t} kind={t} />)}
              </div>
              <button style={{ position: "absolute" }} />
            </div>
          ))}

          {/* rows */}
          {rows.map((row, ri) => (
            <React.Fragment key={row.k}>
              <div style={{
                padding: "14px 22px",
                background: "var(--bg-2)",
                borderTop: "1px solid var(--line)",
                fontSize: 12, fontWeight: 600, color: "var(--mute)",
                display: "flex", alignItems: "center",
                textTransform: row.k.includes("_") || row.k === "shape" || row.k === "spark" ? "none" : "none",
              }}>{row.label}</div>
              {cards.map((r, i) => {
                const win = winners[row.k] === r.id;
                return (
                  <div key={r.id + row.k} style={{
                    padding: "14px 22px", borderTop: "1px solid var(--line)", borderLeft: "1px solid var(--line)",
                    background: win ? "color-mix(in oklab, var(--sage) 8%, var(--paper))" : "var(--paper)",
                    display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "var(--ink-2)",
                  }}>
                    {row.k === "shape" && <CodeShape shape={r.shape} size={56} />}
                    {row.k === "spark" && <Sparkline data={r.activity} w={150} h={28} stroke={win ? "var(--terra)" : "var(--sage)"} />}
                    {["stars","contribs","deps","size"].includes(row.k) && (
                      <span className="tnum" style={{ color: "var(--ink)", fontWeight: 600, fontSize: 15, fontFamily: "var(--font-display)" }}>{data[r.id][row.k]}</span>
                    )}
                    {row.k === "lang" && <LangDot lang={r.lang} />}
                    {row.k === "license" && <span className="chip ghost"><I name="scale" size={11}/>{data[r.id][row.k]}</span>}
                    {["match","freshness","trust_score"].includes(row.k) && (
                      <div style={{ display: "flex", alignItems: "center", gap: 10, width: "100%" }}>
                        <div style={{ flex: 1, height: 5, background: "var(--bg-3)", borderRadius: 999 }}>
                          <div style={{
                            width: data[r.id][row.k] + "%", height: "100%",
                            background: row.k === "match" ? "var(--terra)" : "var(--sage)",
                            borderRadius: 999,
                          }} />
                        </div>
                        <span className="tnum" style={{ width: 32, fontWeight: 600 }}>{data[r.id][row.k]}</span>
                      </div>
                    )}
                    {row.k === "first" && <span style={{ color: "var(--mute)" }}>{data[r.id][row.k]}</span>}
                    {win && <span className="chip sage" style={{ marginLeft: "auto" }}><I name="check" size={10} sw={2.5}/> best</span>}
                  </div>
                );
              })}
            </React.Fragment>
          ))}

          {/* Trust ledger row */}
          <div style={{
            padding: "14px 22px", background: "var(--bg-2)", borderTop: "1px solid var(--line)",
            fontSize: 12, fontWeight: 600, color: "var(--mute)",
          }}>Trust ledger</div>
          {cards.map(r => (
            <div key={r.id + "_tl"} style={{
              padding: "14px 22px", borderTop: "1px solid var(--line)", borderLeft: "1px solid var(--line)",
              background: "var(--paper)",
            }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 5 }}>
                {Object.keys(TRUST).map(k => {
                  const has = r.trust.includes(k);
                  return (
                    <div key={k} style={{
                      display: "flex", alignItems: "center", gap: 6, fontSize: 11, fontWeight: 500,
                      color: has ? "var(--sage-2)" : "var(--mute-2)",
                    }}>
                      <span style={{
                        width: 12, height: 12, borderRadius: 3,
                        background: has ? "color-mix(in oklab, var(--sage) 22%, var(--paper))" : "transparent",
                        border: "1px solid " + (has ? "color-mix(in oklab, var(--sage) 50%, var(--line))" : "var(--line)"),
                        display: "inline-flex", alignItems: "center", justifyContent: "center",
                      }}>
                        {has ? <I name="check" size={8} sw={3} style={{ color: "var(--sage-2)" }} /> : null}
                      </span>
                      {TRUST[k].label}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div style={{ marginTop: 18, padding: 18, borderRadius: 12, border: "1px dashed var(--line-2)", background: "var(--bg-2)",
          display: "flex", alignItems: "center", gap: 14 }}>
          <I name="diff" size={20} style={{ color: "var(--mute)" }} />
          <div style={{ flex: 1 }}>
            <div className="display" style={{ fontSize: 14, fontWeight: 600, color: "var(--ink)" }}>Compare against last quarter</div>
            <div style={{ fontSize: 12, color: "var(--mute)" }}>See how trust scores, activity, and rankings changed since 2026-Q1.</div>
          </div>
          <button className="chip"><I name="clock" size={11}/> 2026-Q1 snapshot</button>
          <button style={{
            padding: "9px 14px", borderRadius: 8, fontSize: 13, fontWeight: 600,
            background: "var(--ink)", color: "var(--bg)",
          }}>Run diff</button>
        </div>
      </div>
    </div>
  );
};

window.V4Compare = V4Compare;
