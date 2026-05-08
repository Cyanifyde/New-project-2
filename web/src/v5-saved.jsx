// V5 — Saved & Watch (the dashboard for ongoing discovery)
// Pinned saved searches with new-result counters, alert subscriptions, share
// + compare controls, recent activity feed.

const V5Saved = () => {
  const saved = [
    {
      id: "s1", title: "rust auth libraries · audited",
      query: "language:rust topic:auth trust:audited active:30d",
      pinned: true, alert: "daily", new: 12, total: 64, owner: "you",
      spark: [4,5,4,7,6,8,7,9,11,10,12,14],
      tags: ["auth","rust","audit"],
      collaborators: ["devi","mira","jonas"],
      lastNew: "drift-auth · 2h ago",
      shape: "fanout",
    },
    {
      id: "s2", title: "edge runtime ↔ postgres",
      query: "topic:edge AND topic:postgres trust:reproducible",
      pinned: true, alert: "weekly", new: 3, total: 28, owner: "you",
      spark: [2,3,3,2,4,5,4,6,5,7,6,8],
      tags: ["edge","postgres"],
      collaborators: ["devi"],
      lastNew: "neon-edge · 1d ago",
      shape: "mesh",
    },
    {
      id: "s3", title: "Maintainers I sponsor",
      query: "type:user funded:by:me",
      pinned: true, alert: "off", new: 0, total: 14, owner: "you",
      spark: [1,1,2,2,1,3,2,3,2,3,3,4],
      tags: ["people","sponsor"],
      collaborators: [],
      lastNew: "no new results",
      shape: "star",
    },
    {
      id: "s4", title: "CI runners with reproducible builds",
      query: "type:app category:ci trust:reproducible",
      pinned: false, alert: "weekly", new: 5, total: 22, owner: "Meadow team",
      spark: [3,4,3,5,6,5,7,6,8,9,11,10],
      tags: ["marketplace","ci"],
      collaborators: ["mira","jonas","amir","kira"],
      lastNew: "hammer-ci · 6h ago",
      shape: "tree",
    },
    {
      id: "s5", title: "datasets for migration testing",
      query: "type:dataset license:permissive size:<2GB",
      pinned: false, alert: "off", new: 1, total: 9, owner: "you",
      spark: [1,1,1,2,1,1,2,2,1,2,2,3],
      tags: ["dataset"],
      collaborators: [],
      lastNew: "nyc-pg-dump · 3d ago",
      shape: "line",
    },
  ];

  return (
    <div className="cairn-app" style={{ width: 1440, minHeight: 1100, background: "var(--bg)" }}>
      <TopNav>
        <div style={{ width: 380 }}>
          <NLBar value="search across your saved trails" hint="all 5 saved · 21 new since last visit" />
        </div>
      </TopNav>

      {/* Page header */}
      <section style={{ padding: "32px 40px 22px", display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
        <div>
          <div className="mono" style={{ color: "var(--mute)", marginBottom: 6 }}>cairn / trails</div>
          <h1 className="display" style={{ fontSize: 34, fontWeight: 600, letterSpacing: "-0.025em", margin: 0 }}>
            Your trails
          </h1>
          <div style={{ color: "var(--mute)", fontSize: 13, marginTop: 6 }}>
            Saved searches that watch the public commons for you. <span className="lnk">How trails work</span>.
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <span className="chip"><I name="bell" size={11}/> 21 new across all trails</span>
          <button className="chip" style={{ padding: "8px 14px" }}><I name="diff" size={11}/> Compare two</button>
          <button style={{
            padding: "9px 14px", borderRadius: 8, fontSize: 13, fontWeight: 600,
            background: "var(--ink)", color: "var(--bg)",
            display: "inline-flex", alignItems: "center", gap: 6,
          }}><I name="plus" size={12}/> New trail</button>
        </div>
      </section>

      {/* Stats strip */}
      <section style={{ padding: "0 40px 22px" }}>
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14,
        }}>
          {[
            { k: "Trails", v: "5", sub: "3 pinned to dashboard" },
            { k: "Watching", v: "137", sub: "results across all trails" },
            { k: "New since Tue", v: "21", sub: "+34% vs last week" },
            { k: "Subscribers", v: "12", sub: "people on shared trails" },
          ].map(s => (
            <div key={s.k} style={{ padding: "18px 20px", background: "var(--paper)", border: "1px solid var(--line)", borderRadius: 12 }}>
              <div className="display" style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--mute)", marginBottom: 8 }}>{s.k}</div>
              <div className="display tnum" style={{ fontSize: 30, fontWeight: 600, letterSpacing: "-0.025em", lineHeight: 1, marginBottom: 6 }}>{s.v}</div>
              <div style={{ fontSize: 11, color: "var(--mute)" }}>{s.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pinned section */}
      <section style={{ padding: "0 40px 30px" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 12, margin: "12px 0 14px" }}>
          <I name="pin" size={14} style={{ color: "var(--terra)" }} />
          <h2 className="display" style={{ fontSize: 16, fontWeight: 600, letterSpacing: "-0.01em", margin: 0 }}>Pinned to dashboard</h2>
          <span className="mono" style={{ color: "var(--mute)" }}>{saved.filter(s => s.pinned).length} of 5</span>
          <div style={{ flex: 1, height: 1, background: "var(--line)" }} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
          {saved.filter(s => s.pinned).map(s => <TrailCard key={s.id} s={s} />)}
        </div>
      </section>

      {/* All saved (table) */}
      <section style={{ padding: "0 40px 60px" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 12, margin: "12px 0 14px" }}>
          <I name="layers" size={14} style={{ color: "var(--mute)" }} />
          <h2 className="display" style={{ fontSize: 16, fontWeight: 600, letterSpacing: "-0.01em", margin: 0 }}>All trails</h2>
          <span className="mono" style={{ color: "var(--mute)" }}>{saved.length}</span>
          <div style={{ flex: 1, height: 1, background: "var(--line)" }} />
          <IconBtn name="filter" label="Filter" />
          <IconBtn name="layers" label="Sort: Recent activity" />
        </div>

        <div style={{ background: "var(--paper)", border: "1px solid var(--line)", borderRadius: 12, overflow: "hidden" }}>
          <div style={{
            display: "grid", gridTemplateColumns: "32px 2fr 1fr 110px 100px 130px 130px 80px",
            padding: "10px 18px", fontSize: 11, fontWeight: 600, color: "var(--mute)",
            textTransform: "uppercase", letterSpacing: "0.08em",
            borderBottom: "1px solid var(--line)", background: "var(--bg-2)",
          }}>
            <div></div>
            <div>Trail</div>
            <div>Activity</div>
            <div>New</div>
            <div>Alert</div>
            <div>Owner</div>
            <div>Collaborators</div>
            <div></div>
          </div>
          {saved.map((s, i) => <TrailRow key={s.id} s={s} last={i === saved.length - 1} />)}
        </div>
      </section>
    </div>
  );
};

const TrailCard = ({ s }) => (
  <article style={{
    padding: 20, background: "var(--paper)", border: "1px solid var(--line)", borderRadius: 14,
    position: "relative",
  }}>
    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 10 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
        {s.tags.map(t => <span key={t} className="chip ghost mono">{t}</span>)}
      </div>
      <button style={{ color: "var(--terra)" }}><I name="pin" size={14} /></button>
    </div>
    <h3 className="display" style={{ fontSize: 19, fontWeight: 600, letterSpacing: "-0.018em", margin: "0 0 6px" }}>{s.title}</h3>
    <code className="mono" style={{
      display: "block", fontSize: 11, color: "var(--mute)",
      padding: "6px 8px", background: "var(--bg-2)", borderRadius: 6,
      marginBottom: 14, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
    }}>{s.query}</code>

    <div style={{ display: "flex", alignItems: "flex-end", gap: 14, marginBottom: 14 }}>
      <div>
        <div className="mono" style={{ color: "var(--mute)", fontSize: 10, marginBottom: 2 }}>NEW · 7d</div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
          <span className="display tnum" style={{ fontSize: 28, fontWeight: 600, letterSpacing: "-0.025em",
            color: s.new > 0 ? "var(--terra)" : "var(--mute-2)" }}>{s.new}</span>
          <span className="tnum" style={{ fontSize: 11, color: "var(--mute)" }}>/ {s.total} total</span>
        </div>
      </div>
      <div style={{ flex: 1 }}>
        <Sparkline data={s.spark} w={140} h={32} stroke={s.new > 0 ? "var(--terra)" : "var(--mute-2)"} />
      </div>
    </div>

    <div style={{ fontSize: 11, color: "var(--mute)", marginBottom: 14, display: "flex", alignItems: "center", gap: 6 }}>
      <span style={{ width: 6, height: 6, borderRadius: 999, background: s.new > 0 ? "var(--terra)" : "var(--line-2)" }} />
      Latest · <span style={{ color: "var(--ink-2)" }}>{s.lastNew}</span>
    </div>

    <div style={{ display: "flex", alignItems: "center", gap: 8, paddingTop: 14, borderTop: "1px solid var(--line)" }}>
      <span className="chip" style={{ padding: "4px 8px" }}>
        <I name="bell" size={10} sw={2}/> {s.alert === "off" ? "no alerts" : s.alert}
      </span>
      <div style={{ flex: 1 }} />
      {s.collaborators.length > 0 && (
        <div style={{ display: "flex", marginRight: 4 }}>
          {s.collaborators.slice(0,3).map((c,i) => (
            <span key={c} style={{ marginLeft: i === 0 ? 0 : -8 }}>
              <Avatar name={c} size={20} />
            </span>
          ))}
        </div>
      )}
      <button style={{ color: "var(--mute)" }}><I name="share" size={13}/></button>
      <button style={{ color: "var(--mute)" }}><I name="more" size={13}/></button>
    </div>
  </article>
);

const TrailRow = ({ s, last }) => (
  <div style={{
    display: "grid", gridTemplateColumns: "32px 2fr 1fr 110px 100px 130px 130px 80px",
    padding: "16px 18px", alignItems: "center", borderBottom: last ? 0 : "1px solid var(--line)",
    fontSize: 13,
  }}>
    <div>
      <I name="pin" size={14} style={{ color: s.pinned ? "var(--terra)" : "var(--line-2)" }} />
    </div>
    <div style={{ minWidth: 0 }}>
      <div className="display" style={{ fontSize: 14, fontWeight: 600, marginBottom: 2 }}>{s.title}</div>
      <code className="mono" style={{ color: "var(--mute)", fontSize: 11, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", display: "block" }}>{s.query}</code>
    </div>
    <div><Sparkline data={s.spark} w={120} h={22} stroke="var(--sage)" /></div>
    <div>
      {s.new > 0 ? (
        <span className="chip terra"><span className="dot" /> {s.new} new</span>
      ) : (
        <span style={{ fontSize: 12, color: "var(--mute)" }}>—</span>
      )}
    </div>
    <div>
      <span className="chip" style={{ padding: "3px 8px" }}>
        <I name="bell" size={10} sw={2}/> {s.alert === "off" ? "off" : s.alert}
      </span>
    </div>
    <div style={{ fontSize: 12, color: "var(--ink-2)" }}>{s.owner}</div>
    <div style={{ display: "flex" }}>
      {s.collaborators.length === 0 && <span style={{ fontSize: 12, color: "var(--mute)" }}>—</span>}
      {s.collaborators.slice(0,4).map((c,i) => (
        <span key={c} style={{ marginLeft: i === 0 ? 0 : -8 }}>
          <Avatar name={c} size={22} />
        </span>
      ))}
      {s.collaborators.length > 4 && (
        <span className="tnum" style={{
          marginLeft: -8, width: 22, height: 22, borderRadius: 999,
          background: "var(--bg-3)", color: "var(--mute)", fontSize: 10,
          display: "inline-flex", alignItems: "center", justifyContent: "center",
          border: "2px solid var(--paper)", fontWeight: 600,
        }}>+{s.collaborators.length - 4}</span>
      )}
    </div>
    <div style={{ display: "flex", justifyContent: "flex-end", gap: 4 }}>
      <button style={{ padding: 4, color: "var(--mute)" }}><I name="share" size={13}/></button>
      <button style={{ padding: 4, color: "var(--mute)" }}><I name="more" size={13}/></button>
    </div>
  </div>
);

window.V5Saved = V5Saved;
