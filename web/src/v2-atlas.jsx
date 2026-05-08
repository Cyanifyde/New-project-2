// V2 — Atlas Map
// Cluster-map overview at top. Brushable scatter of results in 2D semantic
// space, colored by entity kind. Bottom: list of currently-brushed results.

const V2Atlas = () => {
  // Generated cluster: 6 cluster centers, 14 points each-ish, coords are layout-only
  const clusters = [
    { id: "auth", label: "Auth & Identity", x: 0.22, y: 0.32, color: "var(--terra)", n: 142 },
    { id: "db",   label: "Databases & ORMs", x: 0.55, y: 0.22, color: "var(--sage)", n: 308 },
    { id: "ci",   label: "CI / Build / Ship", x: 0.78, y: 0.40, color: "var(--gold)", n: 91 },
    { id: "obs",  label: "Observability", x: 0.62, y: 0.62, color: "var(--sky)", n: 64 },
    { id: "edge", label: "Edge runtime",  x: 0.30, y: 0.70, color: "var(--plum)", n: 47 },
    { id: "doc",  label: "Docs & Wikis",  x: 0.46, y: 0.46, color: "var(--ink)", n: 220 },
  ];

  // Deterministic point cloud per cluster
  const points = [];
  clusters.forEach((c, ci) => {
    const count = Math.min(48, Math.round(c.n / 6));
    for (let i = 0; i < count; i++) {
      const a = (ci * 17 + i * 31) % 360;
      const r = 0.025 + ((i * 7) % 9) / 100;
      const x = c.x + Math.cos(a * Math.PI / 180) * r;
      const y = c.y + Math.sin(a * Math.PI / 180) * r * 0.85;
      points.push({ x, y, c: c.color, big: i === 0 || i === 3, cid: c.id });
    }
  });

  const [brush, setBrush] = React.useState({ x: 0.18, y: 0.16, w: 0.30, h: 0.28 });
  const [hoverCluster, setHoverCluster] = React.useState("db");

  const inBrush = (p) => p.x > brush.x && p.x < brush.x + brush.w && p.y > brush.y && p.y < brush.y + brush.h;
  const brushedPts = points.filter(inBrush);
  const brushedClusters = [...new Set(brushedPts.map(p => p.cid))];

  // Sample listed results (re-use SAMPLE.results)
  const listed = SAMPLE.results.slice(0, 4);

  return (
    <div className="cairn-app" style={{ width: 1440, minHeight: 1100, background: "var(--bg)" }}>
      <TopNav>
        <div style={{ width: 520 }}>
          <NLBar value="developer-tools clusters near “database migrations”" hint="Atlas mode · 872 results in 6 clusters" />
        </div>
      </TopNav>

      <div style={{ display: "grid", gridTemplateColumns: "260px 1fr", minHeight: 1000 }}>
        {/* Filter rail (compact in atlas mode) */}
        <aside style={{ borderRight: "1px solid var(--line)" }}>
          <div style={{ padding: "16px 18px", borderBottom: "1px solid var(--line)" }}>
            <div className="display" style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--mute)", marginBottom: 8 }}>View</div>
            <div style={{ display: "flex", gap: 4, padding: 3, background: "var(--bg-3)", borderRadius: 8 }}>
              {[["map","Atlas"],["list","List"],["grid","Grid"]].map(([k,l],i) => (
                <button key={k} style={{
                  flex: 1, padding: "6px 8px", borderRadius: 6, fontSize: 12, fontWeight: 500,
                  background: i === 0 ? "var(--paper)" : "transparent",
                  boxShadow: i === 0 ? "0 1px 2px rgba(0,0,0,.06)" : "none",
                  color: i === 0 ? "var(--ink)" : "var(--mute)",
                }}>
                  <I name={k === "map" ? "map" : k === "list" ? "layers" : "graph"} size={12} sw={1.8} style={{ marginRight: 4, verticalAlign: -2 }} />
                  {l}
                </button>
              ))}
            </div>
          </div>

          <div style={{ padding: "14px 18px" }}>
            <div className="display" style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--mute)", marginBottom: 10 }}>Clusters · 6</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {clusters.map(c => (
                <button key={c.id} onMouseEnter={() => setHoverCluster(c.id)}
                  style={{
                    display: "flex", alignItems: "center", gap: 8, padding: "8px 10px",
                    margin: "0 -10px", borderRadius: 8,
                    background: hoverCluster === c.id ? "var(--bg-3)" : "transparent",
                    fontSize: 13, color: "var(--ink-2)", textAlign: "left",
                  }}>
                  <span style={{ width: 10, height: 10, borderRadius: 999, background: c.color, flex: "0 0 auto" }} />
                  <span style={{ flex: 1, fontWeight: 500 }}>{c.label}</span>
                  <span className="tnum" style={{ fontSize: 11, color: "var(--mute)" }}>{c.n}</span>
                </button>
              ))}
            </div>
          </div>

          <FacetGroup title="Trust">
            <FacetRow label="Verified" count={1240} checked />
            <FacetRow label="Audited" count={388} />
            <FacetRow label="Reproducible" count={612} />
            <FacetRow label="Active" count={2104} checked />
          </FacetGroup>

          <FacetGroup title="Distance">
            <div style={{ padding: "0 4px" }}>
              <input type="range" min="0" max="100" defaultValue="55" style={{ width: "100%", accentColor: "var(--terra)" }} />
              <div className="mono" style={{ display: "flex", justifyContent: "space-between", color: "var(--mute)", marginTop: 4 }}>
                <span>tight</span><span>wide</span>
              </div>
            </div>
          </FacetGroup>
        </aside>

        {/* Map + bottom list */}
        <main style={{ display: "grid", gridTemplateRows: "560px 1fr", minWidth: 0 }}>
          <AtlasMap clusters={clusters} points={points} brush={brush} setBrush={setBrush}
            hoverCluster={hoverCluster} setHoverCluster={setHoverCluster} brushedPts={brushedPts} />

          {/* Brushed list */}
          <section style={{ padding: "20px 28px", borderTop: "1px solid var(--line)", background: "var(--bg-2)" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div className="display" style={{ fontSize: 18, fontWeight: 600, letterSpacing: "-0.015em" }}>
                  In selection · <span className="tnum">{brushedPts.length}</span> results
                </div>
                <div style={{ display: "flex", gap: 4 }}>
                  {brushedClusters.map(cid => {
                    const c = clusters.find(cc => cc.id === cid);
                    return c && <span key={cid} className="chip" style={{ borderColor: "color-mix(in oklab," + c.color + " 40%, var(--line))" }}>
                      <span style={{ width: 7, height: 7, borderRadius: 999, background: c.color }} /> {c.label}
                    </span>;
                  })}
                </div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <IconBtn name="bell" label="Watch this region" />
                <IconBtn name="pin" label="Pin" />
                <IconBtn name="share" label="Share view" />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12 }}>
              {listed.map(r => <AtlasCard key={r.id} r={r} />)}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

const AtlasMap = ({ clusters, points, brush, hoverCluster, brushedPts }) => {
  const W = 1180, H = 560;
  return (
    <div style={{ position: "relative", overflow: "hidden", background: "var(--bg)" }}>
      {/* faint topographic rings */}
      <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.7" fill="var(--line-2)" opacity="0.6" />
          </pattern>
        </defs>
        <rect width={W} height={H} fill="url(#dots)" />
        {/* topo rings around clusters */}
        {clusters.map((c, i) => (
          <g key={c.id} opacity={hoverCluster === c.id ? 0.35 : 0.16}>
            {[40, 70, 100, 140].map((r, ri) => (
              <ellipse key={ri} cx={c.x * W} cy={c.y * H} rx={r * 1.4} ry={r * 0.85}
                fill="none" stroke={c.color} strokeWidth="1" strokeDasharray={ri === 0 ? "0" : "2 4"} />
            ))}
          </g>
        ))}

        {/* points */}
        {points.map((p, i) => {
          const inBr = p.x > brush.x && p.x < brush.x + brush.w && p.y > brush.y && p.y < brush.y + brush.h;
          return <circle key={i} cx={p.x * W} cy={p.y * H} r={p.big ? 4 : 2.4}
            fill={p.c} opacity={inBr ? 1 : 0.55} />;
        })}

        {/* brush */}
        <g>
          <rect x={brush.x * W} y={brush.y * H} width={brush.w * W} height={brush.h * H}
            fill="color-mix(in oklab, var(--terra) 14%, transparent)"
            stroke="var(--terra)" strokeWidth="1.5" strokeDasharray="6 3" rx="6" />
          <circle cx={brush.x * W} cy={brush.y * H} r="4" fill="var(--terra)" />
          <circle cx={(brush.x + brush.w) * W} cy={(brush.y + brush.h) * H} r="4" fill="var(--terra)" />
        </g>

        {/* cluster labels */}
        {clusters.map(c => (
          <g key={c.id}>
            <rect x={c.x * W - 70} y={c.y * H - 10} width="140" height="22" rx="11"
              fill="var(--paper)" stroke="var(--line)" />
            <circle cx={c.x * W - 56} cy={c.y * H + 1} r="3.5" fill={c.color} />
            <text x={c.x * W - 46} y={c.y * H + 4} fontSize="11" fontFamily="var(--font-display)" fontWeight="600" fill="var(--ink)">
              {c.label}
            </text>
            <text x={c.x * W + 50} y={c.y * H + 4} fontSize="10" fontFamily="var(--font-mono)" fill="var(--mute)" textAnchor="end">
              {c.n}
            </text>
          </g>
        ))}
      </svg>

      {/* Map chrome */}
      <div style={{ position: "absolute", top: 16, left: 20, display: "flex", alignItems: "center", gap: 10 }}>
        <span className="chip terra"><I name="map" size={11}/> Atlas mode</span>
        <span className="mono" style={{ color: "var(--mute)", fontSize: 11 }}>UMAP · cosine</span>
      </div>
      <div style={{ position: "absolute", top: 16, right: 20, display: "flex", gap: 6 }}>
        <button className="chip" style={{ padding: "6px 8px" }}><I name="plus" size={12}/></button>
        <button className="chip" style={{ padding: "6px 8px" }}><I name="minus" size={12}/></button>
        <button className="chip" style={{ padding: "6px 10px" }}><I name="compass" size={12}/> recenter</button>
      </div>
      <div style={{
        position: "absolute", bottom: 14, left: 20, padding: "10px 14px",
        background: "var(--paper)", border: "1px solid var(--line)", borderRadius: 10,
        display: "flex", alignItems: "center", gap: 14, fontSize: 11, color: "var(--mute)",
      }}>
        <span className="display" style={{ color: "var(--ink)", fontWeight: 600 }}>Legend</span>
        {clusters.slice(0,5).map(c => (
          <span key={c.id} style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
            <span style={{ width: 7, height: 7, borderRadius: 999, background: c.color }} />
            {c.label}
          </span>
        ))}
      </div>
      <div style={{
        position: "absolute", bottom: 14, right: 20, padding: "10px 14px",
        background: "var(--paper)", border: "1px solid var(--line)", borderRadius: 10,
        fontSize: 11, color: "var(--mute)", display: "flex", alignItems: "center", gap: 8,
      }}>
        <I name="filter" size={12}/> drag to brush · <span className="mono">{brushedPts.length}</span> in selection
      </div>
    </div>
  );
};

const AtlasCard = ({ r }) => (
  <article style={{
    padding: "14px 16px", background: "var(--paper)",
    border: "1px solid var(--line)", borderRadius: 10,
    display: "grid", gridTemplateColumns: "1fr 80px", gap: 14, alignItems: "center",
  }}>
    <div style={{ minWidth: 0 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
        <EntityIcon kind={r.kind} size={13} />
        <h3 className="display" style={{ fontSize: 14, fontWeight: 600, margin: 0,
          fontFamily: r.kind === "code" ? "var(--font-mono)" : "var(--font-display)" }}>{r.name}</h3>
      </div>
      <p style={{ fontSize: 12, color: "var(--ink-2)", margin: "0 0 6px", lineHeight: 1.5,
                  whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{r.blurb}</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 4, alignItems: "center" }}>
        {r.trust.slice(0,3).map(t => <TrustChip key={t} kind={t} />)}
        {r.lang && <LangDot lang={r.lang} />}
      </div>
    </div>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
      <CodeShape shape={r.shape} size={48} />
      <Sparkline data={r.activity} w={70} h={16} stroke="var(--sage)" />
    </div>
  </article>
);

window.V2Atlas = V2Atlas;
