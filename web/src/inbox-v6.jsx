// V6 — Three-pane workbench (queue + preview)
const InboxV6 = () => {
  const items = INBOX.items;
  const focused = items[2]; // governance co-sign

  return (
    <InboxShell searchValue="all open · sort:priority">
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "440px 1fr", minHeight: 0 }}>
        {/* Queue list */}
        <div style={{ borderRight: "1px solid var(--line)", display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--line)" }}>
            <HeroMetric count={3} total={12} />
          </div>
          <div style={{ flex: 1, overflow: "auto" }}>
            {items.map(it => <CompactRow key={it.id} it={it} focused={focused.id === it.id}/>)}
          </div>
        </div>

        {/* Preview pane */}
        <div style={{ overflow: "auto", padding: "26px 32px", background: "var(--bg)" }}>
          <PreviewPane it={focused}/>
        </div>
      </div>
    </InboxShell>
  );
};

const CompactRow = ({ it, focused }) => {
  const k = KIND[it.kind];
  return (
    <div style={{
      padding: "12px 16px",
      background: focused ? "var(--paper)" : "transparent",
      borderLeft: "3px solid " + (focused ? "var(--terra)" : "transparent"),
      borderBottom: "1px solid var(--line)",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
        <PriorityDot urgency={it.urgency}/>
        <KindBadge kind={it.kind} mini/>
        <Avatar name={it.from} size={16}/>
        <span className="mono" style={{ fontSize: 10, color: "var(--mute)" }}>{it.from}</span>
        <div style={{ flex: 1 }}/>
        <span className="mono" style={{ fontSize: 10, color: "var(--mute)" }}>{it.time}</span>
      </div>
      <div className="display" style={{
        fontSize: 13, fontWeight: it.state === "unread" ? 600 : 500,
        marginBottom: 4, color: it.state === "unread" ? "var(--ink)" : "var(--ink-2)",
        whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
        letterSpacing: "-0.01em",
      }}>{it.title}</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 5, alignItems: "center", fontSize: 11, color: "var(--mute)" }}>
        <span className="mono">{it.repo}</span>
        {it.reasons.slice(0,1).map((r,i)=> <span key={i}>· {r}</span>)}
      </div>
    </div>
  );
};

const PreviewPane = ({ it }) => (
  <div>
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
      <KindBadge kind={it.kind}/>
      <PriorityDot urgency={it.urgency}/>
      <span className="chip" style={{ background: "var(--terra)", color: "#fff", borderColor: "var(--terra)" }}>now</span>
      <span style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
        <ActionBtn><I name="clock" size={10}/></ActionBtn>
        <ActionBtn><I name="users" size={10}/></ActionBtn>
        <ActionBtn><I name="x" size={10}/></ActionBtn>
        <ActionBtn primary><I name="check" size={10} sw={2.5}/> Co-sign with passkey</ActionBtn>
      </span>
    </div>

    <h1 className="display" style={{ fontSize: 26, fontWeight: 600, letterSpacing: "-0.022em", margin: "0 0 8px", lineHeight: 1.2 }}>{it.title}</h1>
    <div style={{ fontSize: 13, color: "var(--mute)", marginBottom: 22, display: "flex", alignItems: "center", gap: 12 }}>
      <Avatar name="Mira Okafor" size={20}/>
      <span><b style={{ color: "var(--ink-2)" }}>@mira</b> initiated · 8h ago</span>
      <span>· time-lock <b style={{ color: "var(--terra-2)" }}>16h remaining</b></span>
    </div>

    {/* Quorum strip */}
    <div style={{ padding: 16, border: "1px solid var(--line)", borderRadius: 12, background: "var(--paper)", marginBottom: 14,
      display: "grid", gridTemplateColumns: "1fr auto", gap: 14, alignItems: "center" }}>
      <div>
        <div className="display" style={{ fontSize: 13, fontWeight: 600, marginBottom: 2 }}>Quorum · 2 of 3 admins</div>
        <div style={{ fontSize: 12, color: "var(--mute)" }}>You are co-signer #2. Once you confirm, time-lock starts counting toward execution.</div>
      </div>
      <div style={{ display: "flex" }}>
        {[{n:"Mira",s:"ok"},{n:"You",s:"now"},{n:"Jonas",s:"wait"}].map((a,i)=>(
          <div key={i} style={{ marginLeft: i?-10:0, position:"relative", border:"2px solid var(--paper)", borderRadius:999 }}>
            <Avatar name={a.n} size={32}/>
            <span style={{ position:"absolute", bottom:-2, right:-2, width:14, height:14, borderRadius:999,
              border:"2px solid var(--paper)",
              background: a.s==="ok"?"var(--sage)":a.s==="now"?"var(--terra)":"var(--mute-2)",
              display:"inline-flex", alignItems:"center", justifyContent:"center" }}>
              {a.s==="ok" && <I name="check" size={7} sw={4} style={{color:"#fff"}}/>}
              {a.s==="now" && <I name="sparkles" size={7} sw={3} style={{color:"#fff"}}/>}
            </span>
          </div>
        ))}
      </div>
    </div>

    {/* Why this priority */}
    <div style={{ padding: 14, borderRadius: 12, background: "color-mix(in oklab, var(--terra) 5%, var(--paper))",
      border: "1px solid color-mix(in oklab, var(--terra) 25%, var(--line))", marginBottom: 14 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
        <I name="sparkles" size={13} style={{ color: "var(--terra-2)" }}/>
        <span className="display" style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--terra-2)" }}>Why this is #1 in your queue</span>
      </div>
      <p style={{ margin: 0, fontSize: 13, lineHeight: 1.55, color: "var(--ink-2)" }}>
        Time-lock executes whether or not you co-sign. Without your signature it goes through with the mandatory 24h hold; with it, the receipt is stronger and shows in the public ledger as a 2-of-3 quorum. Best to confirm during your work hours.
      </p>
    </div>

    {/* Activity timeline (compact) */}
    <div style={{ padding: 18, border: "1px solid var(--line)", borderRadius: 12, background: "var(--paper)" }}>
      <div className="display" style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--mute)", marginBottom: 12 }}>Activity</div>
      {[
        { t: "8h ago", who:"@mira", what:"initiated transfer · passkey co-signed" },
        { t: "7h ago", who:"@devi", what:"co-signed with YubiKey · approved" },
        { t: "5h ago", who:"trust",   what:"risk evaluated: high · 14 dependent orgs", chip:"risk: high" },
        { t: "now",    who:"@you",    what:"awaiting your co-sign", now: true },
        { t: "in 16h", who:"trust",   what:"time-lock expires · transfer executes", soon: true },
      ].map((e,i)=>(
        <div key={i} style={{ display:"grid", gridTemplateColumns:"60px 1fr", gap:14, padding:"6px 0",
          borderTop: i?"1px solid var(--line)":"none" }}>
          <span className="mono" style={{ fontSize: 10, color: e.now?"var(--terra-2)":e.soon?"var(--mute)":"var(--mute)" }}>{e.t}</span>
          <div>
            <span style={{ fontSize: 12, color: e.now?"var(--ink)":"var(--ink-2)", fontWeight: e.now?600:500 }}>
              <b className="mono" style={{ fontWeight: 600 }}>{e.who}</b> {e.what}
            </span>
            {e.chip && <span className="chip" style={{ marginLeft: 8, fontSize: 10 }}>{e.chip}</span>}
          </div>
        </div>
      ))}
    </div>
  </div>
);

window.InboxV6 = InboxV6;
