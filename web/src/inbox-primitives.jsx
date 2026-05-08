// Inbox primitives — items, rows, hero metric, keyboard hints, etc.

const INBOX = {
  items: [
    { id:"i1", kind:"review", title:"Review · drift#412 — passkey-bound migrations", from:"@devi", repo:"shoreline/drift",
      time:"08:41", bucket:"now", priority:"P0", urgency:"high", reasons:["Blocks 3 dependents","SLA: 2h"],
      meta:["+182 / -44","2 files","8 comments"], cluster:"auth", state:"unread", action:"approve" },
    { id:"i2", kind:"ci", title:"CI failed · meadow/auth — main · build #2104",
      from:"build-bot", repo:"meadow/auth", time:"08:32", bucket:"now", priority:"P0", urgency:"high",
      reasons:["You merged 11m ago","Blocks deploy"], meta:["3 of 14 jobs failed","integration-edge"], cluster:"auth", state:"unread", action:"investigate" },
    { id:"i3", kind:"governance", title:"Co-sign · transfer drift to @meadow-collective",
      from:"@mira", repo:"trust ledger", time:"08:22", bucket:"now", priority:"P0", urgency:"high",
      reasons:["Time-lock expires in 16h","Quorum 2 of 3"], meta:["passkey required","public receipt"], cluster:"governance", state:"unread", action:"co-sign" },
    { id:"i4", kind:"mention", title:"@kira mentioned you in atlas#88",
      from:"@kira", repo:"cairn/atlas", time:"08:11", bucket:"today", priority:"P1", urgency:"med",
      reasons:["Direct @ in design thread"], meta:["3 replies"], cluster:"docs", state:"unread", action:"reply" },
    { id:"i5", kind:"task", title:"Assigned · spec out idempotency.rs trait split",
      from:"@jonas", repo:"shoreline/drift", time:"yesterday", bucket:"today", priority:"P1", urgency:"med",
      reasons:["Sprint goal","Estimated 4h"], meta:["due Fri"], cluster:"auth", state:"read", action:"start" },
    { id:"i6", kind:"review", title:"Review · drift#410 — fix race in serverless connector",
      from:"@amir", repo:"shoreline/drift", time:"yesterday", bucket:"today", priority:"P1", urgency:"med",
      reasons:["Same area as #412","2 days waiting"], meta:["+24 / -8","1 file"], cluster:"auth", state:"read", action:"approve" },
    { id:"i7", kind:"incident", title:"Node incident · eu-west-1 federation peer · degraded",
      from:"sentinel", repo:"cairn/atlas", time:"06:14", bucket:"today", priority:"P1", urgency:"med",
      reasons:["3 of 5 peers stale","Auto-mitigation in progress"], meta:["affecting 4 orgs"], cluster:"infra", state:"read", action:"watch" },
    { id:"i8", kind:"dispute", title:"Marketplace dispute · lighthouse-ci v2.4 vs @harbor",
      from:"trust", repo:"marketplace", time:"yesterday", bucket:"week", priority:"P2", urgency:"low",
      reasons:["You're listed arbiter","Cooling-off ends Mon"], meta:["3 statements","€2,400 stake"], cluster:"marketplace", state:"read", action:"review" },
    { id:"i9", kind:"trail", title:"Trail · rust auth libraries · audited — 12 new",
      from:"trail-bot", repo:"saved search", time:"06:00", bucket:"week", priority:"P2", urgency:"low",
      reasons:["Daily digest"], meta:["12 new of 64"], cluster:"discovery", state:"read", action:"open" },
    { id:"i10", kind:"sponsor", title:"Sponsorship · @devi · monthly receipt $32",
      from:"billing", repo:"sponsor", time:"3d ago", bucket:"week", priority:"P3", urgency:"low",
      reasons:["Auto-renewed"], meta:["receipt-jul"], cluster:"billing", state:"read", action:"view" },
    { id:"i11", kind:"security", title:"Security · new SSH key added on ThinkPad X1",
      from:"trust", repo:"@mira", time:"4d ago", bucket:"later", priority:"P3", urgency:"low",
      reasons:["Self-initiated · within home network"], meta:["ed25519","receipt-bxQ7"], cluster:"security", state:"read", action:"ack" },
    { id:"i12", kind:"review", title:"Review · auth#212 — passkey enrollment polish",
      from:"@jonas", repo:"meadow/auth", time:"4d ago", bucket:"later", priority:"P3", urgency:"low",
      reasons:["Author waiting > 3d"], meta:["+18 / -6"], cluster:"auth", state:"read", action:"approve" },
  ],
};

const KIND = {
  review:     { icon:"audit",   label:"Review",     color:"var(--terra)" },
  ci:         { icon:"x",       label:"CI",         color:"var(--terra-2)" },
  governance: { icon:"shield",  label:"Governance", color:"var(--ink)" },
  mention:    { icon:"users",   label:"Mention",    color:"var(--sky)" },
  task:       { icon:"check",   label:"Task",       color:"var(--sage)" },
  incident:   { icon:"flag",    label:"Incident",   color:"var(--gold)" },
  dispute:    { icon:"scale",   label:"Dispute",    color:"var(--plum)" },
  trail:      { icon:"map",     label:"Trail",      color:"var(--sage)" },
  sponsor:    { icon:"star",    label:"Sponsor",    color:"var(--gold)" },
  security:   { icon:"lock",    label:"Security",   color:"var(--ink)" },
};

const KindBadge = ({ kind, mini }) => {
  const k = KIND[kind] || KIND.task;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 5,
      padding: mini ? "2px 6px" : "3px 8px",
      borderRadius: 6,
      background: "color-mix(in oklab, " + k.color + " 12%, var(--paper))",
      color: k.color,
      fontSize: mini ? 9 : 10, fontWeight: 700,
      textTransform: "uppercase", letterSpacing: "0.06em",
      fontFamily: "var(--font-mono)",
      border: "1px solid color-mix(in oklab, " + k.color + " 25%, var(--line))",
    }}>
      <I name={k.icon} size={mini ? 8 : 9} sw={2.2} />
      {k.label}
    </span>
  );
};

// Color dot for priority urgency
const PriorityDot = ({ urgency }) => {
  const c = urgency === "high" ? "var(--terra)" : urgency === "med" ? "var(--gold)" : "var(--mute-2)";
  return (
    <span style={{
      width: 8, height: 8, borderRadius: 999, background: c,
      flex: "0 0 auto",
      boxShadow: urgency === "high" ? "0 0 0 3px color-mix(in oklab, var(--terra) 22%, transparent)" : "none",
    }} />
  );
};

const ActionBtn = ({ children, primary, danger, style, ...rest }) => (
  <button {...rest} style={{
    padding: "5px 10px", borderRadius: 6,
    fontSize: 11, fontWeight: 600,
    border: "1px solid " + (primary ? "var(--ink)" : "var(--line)"),
    background: primary ? "var(--ink)" : "var(--paper)",
    color: primary ? "var(--bg)" : danger ? "var(--terra-2)" : "var(--ink-2)",
    display: "inline-flex", alignItems: "center", gap: 4,
    fontFamily: "var(--font-body)",
    ...style,
  }}>{children}</button>
);

const Kbd = ({ children, dim }) => (
  <span className="mono" style={{
    display: "inline-flex", alignItems: "center", justifyContent: "center",
    minWidth: 16, height: 16, padding: "0 4px",
    fontSize: 9.5, fontWeight: 600,
    color: dim ? "var(--mute)" : "var(--ink-2)",
    background: dim ? "transparent" : "var(--paper)",
    border: "1px solid var(--line)", borderRadius: 4,
    boxShadow: dim ? "none" : "0 1px 0 var(--line-2)",
  }}>{children}</span>
);

// HeroMetric — one big calm sentence + small support chips
const HeroMetric = ({ count = 3, total = 12, things = "things blocking your team" }) => (
  <div style={{
    padding: "20px 24px",
    background: "color-mix(in oklab, var(--terra) 5%, var(--paper))",
    border: "1px solid color-mix(in oklab, var(--terra) 25%, var(--line))",
    borderRadius: 16,
    display: "flex", alignItems: "center", gap: 22,
  }}>
    <div style={{
      width: 56, height: 56, borderRadius: 14,
      background: "var(--terra)", color: "var(--paper)",
      display: "inline-flex", alignItems: "center", justifyContent: "center",
      flex: "0 0 auto",
    }}>
      <span className="display tnum" style={{ fontSize: 28, fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1 }}>{count}</span>
    </div>
    <div style={{ flex: 1, minWidth: 0 }}>
      <div className="display" style={{ fontSize: 22, fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1.2 }}>
        {count} {things}
      </div>
      <div style={{ fontSize: 12, color: "var(--mute)", marginTop: 6, display: "flex", gap: 14, alignItems: "center" }}>
        <span>· of <span className="tnum" style={{ color: "var(--ink-2)" }}>{total}</span> in inbox</span>
        <span>· median age <span className="tnum" style={{ color: "var(--ink-2)" }}>14m</span></span>
        <span>· next SLA in <span className="tnum" style={{ color: "var(--terra-2)" }}>1h 47m</span></span>
      </div>
    </div>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
      <Sparkline data={[6,5,7,8,4,3,5,4,3,2,3,3]} w={90} h={24} stroke="var(--terra)" />
      <span className="mono" style={{ fontSize: 9, color: "var(--mute)" }}>queue · 12h</span>
    </div>
  </div>
);

const InboxNav = ({ active = "now" }) => {
  const items = [
    { k:"now", l:"Now", n:3, dot:"var(--terra)" },
    { k:"today", l:"Today", n:4 },
    { k:"week", l:"This week", n:3 },
    { k:"later", l:"Later", n:2 },
    { k:"snoozed", l:"Snoozed", n:5, mute:true },
    { k:"sent", l:"Sent", n:0, mute:true },
    { k:"done", l:"Done · 7d", n:48, mute:true },
  ];
  return (
    <nav style={{ padding: "8px 0", display: "flex", flexDirection: "column", gap: 2 }}>
      {items.map(it => (
        <button key={it.k} style={{
          display: "flex", alignItems: "center", gap: 10,
          padding: "8px 14px",
          background: active === it.k ? "color-mix(in oklab, var(--terra) 10%, transparent)" : "transparent",
          color: active === it.k ? "var(--terra-2)" : it.mute ? "var(--mute)" : "var(--ink-2)",
          fontWeight: active === it.k ? 600 : 500,
          fontSize: 13, textAlign: "left",
          borderLeft: "2px solid " + (active === it.k ? "var(--terra)" : "transparent"),
          marginLeft: -2,
        }}>
          {it.dot && <span style={{ width: 6, height: 6, borderRadius: 999, background: it.dot }} />}
          {!it.dot && <span style={{ width: 6 }} />}
          <span style={{ flex: 1 }}>{it.l}</span>
          <span className="tnum" style={{ fontSize: 11, color: "var(--mute)" }}>{it.n}</span>
        </button>
      ))}
    </nav>
  );
};

const SidebarHeader = ({ children }) => (
  <div style={{
    padding: "10px 16px 6px",
    fontSize: 10, fontWeight: 600, color: "var(--mute)",
    textTransform: "uppercase", letterSpacing: "0.08em",
    fontFamily: "var(--font-display)",
  }}>{children}</div>
);

const FilterRow = ({ label, n, icon, color, active }) => (
  <button style={{
    display: "flex", alignItems: "center", gap: 10,
    padding: "6px 14px", fontSize: 12, color: "var(--ink-2)", textAlign: "left",
    background: active ? "var(--bg-3)" : "transparent",
  }}>
    <I name={icon} size={12} style={{ color: color || "var(--mute)" }} />
    <span style={{ flex: 1 }}>{label}</span>
    <span className="tnum" style={{ fontSize: 11, color: "var(--mute)" }}>{n}</span>
  </button>
);

window.INBOX = INBOX;
window.KIND = KIND;
window.KindBadge = KindBadge;
window.PriorityDot = PriorityDot;
window.ActionBtn = ActionBtn;
window.Kbd = Kbd;
window.HeroMetric = HeroMetric;
window.InboxNav = InboxNav;
window.SidebarHeader = SidebarHeader;
window.FilterRow = FilterRow;
