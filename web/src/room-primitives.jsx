// Room primitives — chat workspace shell + message components.
// Subject: shoreline / drift, room #general

const ROOM_CHANNELS = [
  { group: "stewards", items: [
    { name: "general",   n: 12, unread: 3, color: "var(--terra)", active: true },
    { name: "stewards",  n: 4 },
  ]},
  { group: "topics", items: [
    { name: "auth",        n: 7, unread: 1, color: "var(--terra)" },
    { name: "crdt-rfc",    n: 5, color: "var(--plum)" },
    { name: "runtime",     n: 8 },
    { name: "docs",        n: 3 },
    { name: "incidents",   n: 2, color: "var(--terra-2)" },
  ]},
  { group: "threads (sub-rooms)", items: [
    { name: "passkey-rotation", n: 6, parent: "auth", thread: true },
    { name: "merge-order",      n: 4, parent: "crdt-rfc", thread: true },
  ]},
  { group: "agents", items: [
    { name: "@releaser",  agent: true, status: "live" },
    { name: "@auditor",   agent: true, status: "idle" },
    { name: "@docs-bot",  agent: true, status: "idle" },
  ]},
];

const ROOM_MEMBERS = [
  { name: "Mira Okafor",    h: "@mira",    role: "steward", status: "active",  focus: "writing" },
  { name: "Devi Krishnan",  h: "@devi",    role: "steward", status: "active",  focus: "review #410" },
  { name: "Jonas Vossen",   h: "@jonas",   role: "steward", status: "idle" },
  { name: "Amir Khoury",    h: "@amir",    role: "contrib", status: "active",  focus: "in #auth" },
  { name: "Lina Ferraro",   h: "@lina",    role: "contrib", status: "active" },
  { name: "Sun Park",       h: "@sun",     role: "contrib", status: "idle" },
  { name: "Kai Yamamoto",   h: "@kai",     role: "guest",   status: "active" },
  { name: "Noor Hassan",    h: "@noor",    role: "contrib", status: "offline" },
  { name: "Rio Tanaka",     h: "@rio",     role: "contrib", status: "offline" },
];

const ChannelSidebar = ({ active = "general", channels = ROOM_CHANNELS, compact, voice }) => (
  <aside style={{
    width: compact ? 200 : 232, background: "var(--bg-2)", borderRight: "1px solid var(--line)",
    display: "flex", flexDirection: "column", flex: "0 0 auto",
  }}>
    <div style={{ padding: "14px 16px", borderBottom: "1px solid var(--line)", display: "flex", alignItems: "center", gap: 10 }}>
      <Identicon seed="shoreline-drift" size={28}/>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="display" style={{ fontSize: 13, fontWeight: 600, letterSpacing: "-0.015em" }}>shoreline / drift</div>
        <div className="mono" style={{ fontSize: 9.5, color: "var(--mute)" }}>v0.18.2 · 38 members</div>
      </div>
      <I name="chevron_d" size={12} style={{ color: "var(--mute)" }}/>
    </div>
    {voice && <div style={{ padding: "8px 12px", margin: "8px", borderRadius: 8,
      background: "color-mix(in oklab, var(--sage) 15%, var(--bg-2))",
      border: "1px solid color-mix(in oklab, var(--sage) 35%, var(--line))",
      display: "flex", alignItems: "center", gap: 8, fontSize: 11 }}>
      <span style={{ width: 8, height: 8, borderRadius: 999, background: "var(--sage-2)",
        boxShadow: "0 0 0 0 var(--sage-2)", animation: "pulse 1.6s ease-out infinite" }}/>
      <span style={{ flex: 1 }}>Huddle in <b>#general</b> · 4</span>
      <span className="mono" style={{ color: "var(--mute)" }}>14:22</span>
    </div>}
    <div style={{ flex: 1, padding: "8px 8px 16px", overflow: "hidden" }}>
      {channels.map((g, gi) => (
        <div key={gi} style={{ marginBottom: 14 }}>
          <div className="mono" style={{
            padding: "6px 10px", fontSize: 9.5, fontWeight: 600, color: "var(--mute)",
            textTransform: "uppercase", letterSpacing: "0.1em",
            display: "flex", alignItems: "center", gap: 6,
          }}>
            <I name="chevron_d" size={9}/> {g.group}
          </div>
          {g.items.map((it, ii) => (
            <ChannelRow key={ii} {...it} active={it.active || it.name === active}/>
          ))}
        </div>
      ))}
    </div>
    <div style={{ padding: 12, borderTop: "1px solid var(--line)", display: "flex", alignItems: "center", gap: 10 }}>
      <div style={{ position: "relative" }}>
        <Avatar name="Amir Khoury" size={28}/>
        <span style={{ position: "absolute", right: -1, bottom: -1, width: 9, height: 9, borderRadius: 999,
          background: "var(--sage)", border: "2px solid var(--bg-2)" }}/>
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 11.5, fontWeight: 500 }}>Amir Khoury</div>
        <div className="mono" style={{ fontSize: 9.5, color: "var(--mute)" }}>@amir · contributor</div>
      </div>
      <I name="more" size={14} style={{ color: "var(--mute)" }}/>
    </div>
  </aside>
);

const ChannelRow = ({ name, n, unread, color, active, agent, status, parent, thread }) => {
  const dotColor = agent
    ? (status === "live" ? "var(--terra)" : "var(--mute-2)")
    : (color || "var(--mute-2)");
  return (
    <div style={{
      padding: "5px 10px", borderRadius: 6, margin: "1px 0",
      display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 8, alignItems: "center",
      background: active ? "color-mix(in oklab, var(--terra) 14%, transparent)" : "transparent",
      color: active ? "var(--terra-2)" : "var(--ink-2)",
    }}>
      {agent
        ? <span style={{ width: 6, height: 6, borderRadius: 999, background: dotColor,
            boxShadow: status === "live" ? "0 0 0 3px color-mix(in oklab, " + dotColor + " 25%, transparent)" : "none" }}/>
        : thread
          ? <I name="fork" size={10} style={{ color: "var(--mute)" }}/>
          : <span className="mono" style={{ color: "var(--mute)", fontSize: 12, fontWeight: 600 }}>#</span>}
      <span style={{ fontSize: 12.5, fontWeight: active ? 600 : (unread ? 500 : 400),
        whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
        {agent ? name : (thread ? <>↳ {name}</> : name)}
      </span>
      {unread
        ? <span className="tnum" style={{ background: "var(--terra)", color: "#fff", fontSize: 9.5, fontWeight: 700,
            padding: "1px 6px", borderRadius: 999, minWidth: 16, textAlign: "center", fontFamily: "var(--font-mono)" }}>{unread}</span>
        : (n != null ? <span className="mono" style={{ fontSize: 9.5, color: "var(--mute)" }}>{n}</span> : null)}
    </div>
  );
};

const RoomHeader = ({ name = "general", topic = "Project-wide chatter · v0.19 planning open", count = 12, mod, ext }) => (
  <header style={{
    padding: "14px 22px", borderBottom: "1px solid var(--line)",
    display: "grid", gridTemplateColumns: "1fr auto auto", gap: 16, alignItems: "center",
    background: "var(--paper)",
  }}>
    <div style={{ minWidth: 0 }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
        <span className="display" style={{ color: "var(--mute)", fontSize: 18, fontWeight: 400 }}>#</span>
        <h2 className="display" style={{ fontSize: 18, fontWeight: 600, letterSpacing: "-0.015em", margin: 0 }}>{name}</h2>
        {mod && <span className="chip terra" style={{ fontSize: 10 }}><I name="shield" size={10}/> steward view</span>}
      </div>
      <div style={{ fontSize: 11.5, color: "var(--mute)", marginTop: 2,
        whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{topic}</div>
    </div>
    <PresenceStack count={count}/>
    <div style={{ display: "flex", gap: 6 }}>
      {ext}
      <ActionBtn><I name="pin" size={10}/> Pinned</ActionBtn>
      <ActionBtn><I name="bell" size={10}/></ActionBtn>
      <ActionBtn><I name="more" size={10}/></ActionBtn>
    </div>
  </header>
);

const PresenceStack = ({ count = 12 }) => (
  <div style={{ display: "flex", alignItems: "center" }}>
    {ROOM_MEMBERS.slice(0, 5).map((m, i) => (
      <span key={i} style={{ marginLeft: i ? -6 : 0, position: "relative",
        boxShadow: "0 0 0 2px var(--paper)", borderRadius: 999 }}>
        <Avatar name={m.name} size={24}/>
      </span>
    ))}
    <span style={{ marginLeft: 6, fontSize: 11, color: "var(--mute)" }} className="mono">+{count - 5}</span>
  </div>
);

// ---------- MESSAGES ----------
const Message = ({ m, density = "comfy", showAvatar = true }) => {
  const isAgent = m.agent;
  const padY = density === "compact" ? 4 : 8;
  return (
    <div style={{ padding: padY + "px 22px", display: "grid",
      gridTemplateColumns: "44px 1fr", gap: 12, position: "relative",
      ...(m.highlight ? { background: "color-mix(in oklab, var(--gold) 8%, transparent)" } : {}) }}>
      <div>
        {showAvatar && (isAgent
          ? <AgentBadge name={m.author}/>
          : <Avatar name={m.author} size={32}/>)}
      </div>
      <div style={{ minWidth: 0 }}>
        {showAvatar && (
          <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 2 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: isAgent ? "var(--terra-2)" : "var(--ink)" }}>{m.author}</span>
            {isAgent && <span className="chip terra" style={{ fontSize: 9, padding: "1px 6px" }}>agent</span>}
            {m.role === "steward" && <span className="chip ghost mono" style={{ fontSize: 9 }}>steward</span>}
            <span className="mono" style={{ fontSize: 10, color: "var(--mute)" }}>{m.t}</span>
          </div>
        )}
        <div style={{ fontSize: 13.5, color: "var(--ink-2)", lineHeight: 1.55 }}>
          {renderBody(m.body)}
        </div>
        {m.attachments && m.attachments.map((a, i) => <InlineCard key={i} {...a}/>)}
        {m.reactions && (
          <div style={{ display: "flex", gap: 4, marginTop: 6, flexWrap: "wrap" }}>
            {m.reactions.map((r, i) => (
              <span key={i} className="chip ghost" style={{ fontSize: 11, padding: "2px 7px",
                background: r.you ? "color-mix(in oklab, var(--terra) 12%, var(--paper))" : "var(--bg-2)",
                borderColor: r.you ? "var(--terra)" : "var(--line)" }}>
                {r.e} <span className="mono tnum" style={{ fontSize: 10 }}>{r.n}</span>
              </span>
            ))}
            <button style={{ fontSize: 11, color: "var(--mute)", padding: "2px 6px" }}><I name="plus" size={10}/></button>
          </div>
        )}
        {m.thread && (
          <button style={{ marginTop: 6, padding: "6px 10px", borderRadius: 8,
            border: "1px dashed var(--line-2)", display: "inline-flex", alignItems: "center", gap: 8,
            background: "transparent", color: "var(--ink-2)", fontSize: 11.5 }}>
            <I name="fork" size={11} style={{ color: "var(--terra)" }}/>
            <span style={{ fontWeight: 500 }}>{m.thread.label}</span>
            <span style={{ color: "var(--mute)" }}>· {m.thread.n} replies in sub-room</span>
            <I name="arrow_right" size={10} style={{ color: "var(--mute)" }}/>
          </button>
        )}
      </div>
      {m.receipt && (
        <span className="mono" style={{ position: "absolute", right: 22, top: padY + 6, fontSize: 9.5,
          color: "var(--terra)", letterSpacing: "0.04em" }}>R·{m.receipt}</span>
      )}
    </div>
  );
};

const renderBody = body => {
  if (typeof body === "string") return body;
  return body.map((part, i) => {
    if (typeof part === "string") return <React.Fragment key={i}>{part}</React.Fragment>;
    if (part.mention) return <span key={i} style={{ color: "var(--terra-2)", background: "color-mix(in oklab, var(--terra) 10%, transparent)",
      padding: "0 4px", borderRadius: 4, fontWeight: 500 }}>{part.mention}</span>;
    if (part.code) return <code key={i} className="mono" style={{ background: "var(--bg-2)", padding: "1px 5px", borderRadius: 4, fontSize: 12 }}>{part.code}</code>;
    if (part.b)   return <b key={i}>{part.b}</b>;
    return null;
  });
};

const AgentBadge = ({ name }) => (
  <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center",
    width: 32, height: 32, borderRadius: 8, background: "var(--ink)", color: "var(--terra)",
    fontFamily: "var(--font-mono)", fontWeight: 700, fontSize: 12, position: "relative" }}>
    {name.replace("@", "").slice(0,2).toUpperCase()}
    <span style={{ position: "absolute", right: -2, bottom: -2, width: 10, height: 10, borderRadius: 999,
      background: "var(--terra)", border: "2px solid var(--paper)" }}/>
  </span>
);

const DayDivider = ({ label }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 22px" }}>
    <div style={{ flex: 1, height: 1, background: "var(--line)" }}/>
    <span className="mono" style={{ fontSize: 10, color: "var(--mute)", letterSpacing: "0.08em", textTransform: "uppercase" }}>{label}</span>
    <div style={{ flex: 1, height: 1, background: "var(--line)" }}/>
  </div>
);

// ---------- INLINE CARDS (linked work items) ----------
const InlineCard = ({ kind, ...p }) => {
  if (kind === "patch")    return <PatchCard {...p}/>;
  if (kind === "task")     return <TaskCard {...p}/>;
  if (kind === "run")      return <RunCard {...p}/>;
  if (kind === "receipt")  return <ReceiptCard {...p}/>;
  if (kind === "release")  return <ReleaseCard {...p}/>;
  if (kind === "thread")   return <ThreadPreviewCard {...p}/>;
  return null;
};

const cardWrap = {
  marginTop: 6, padding: "10px 12px",
  background: "var(--paper)", border: "1px solid var(--line)", borderRadius: 8,
  display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 10, alignItems: "center",
  maxWidth: 480,
};

const PatchCard = ({ id, title, author, state }) => (
  <div style={cardWrap}>
    <span style={{ width: 8, height: 8, borderRadius: 999,
      background: state === "ready" ? "var(--sage)" : state === "review" ? "var(--gold)" : "var(--mute-2)" }}/>
    <div>
      <div style={{ display: "flex", gap: 6, alignItems: "baseline" }}>
        <code className="mono" style={{ fontSize: 10.5, color: "var(--mute)" }}>{id}</code>
        <span style={{ fontSize: 12.5, fontWeight: 500 }}>{title}</span>
      </div>
      <div className="mono" style={{ fontSize: 10, color: "var(--mute)", marginTop: 1 }}>patch · {author} · {state}</div>
    </div>
    <I name="arrow_right" size={11} style={{ color: "var(--mute)" }}/>
  </div>
);

const TaskCard = ({ id, title, p, who }) => (
  <div style={cardWrap}>
    <span style={{ width: 22, height: 22, borderRadius: 5, background: "var(--bg-2)", display: "grid", placeItems: "center", color: "var(--mute)" }}>
      <I name="check" size={11}/>
    </span>
    <div>
      <div style={{ display: "flex", gap: 6, alignItems: "baseline" }}>
        <code className="mono" style={{ fontSize: 10.5, color: "var(--mute)" }}>{id}</code>
        <span style={{ fontSize: 12.5, fontWeight: 500 }}>{title}</span>
      </div>
      <div className="mono" style={{ fontSize: 10, color: "var(--mute)", marginTop: 1 }}>task · {p} · {who || "unassigned"}</div>
    </div>
    <I name="arrow_right" size={11} style={{ color: "var(--mute)" }}/>
  </div>
);

const RunCard = ({ id, title, status, dur }) => (
  <div style={{ ...cardWrap, gridTemplateColumns: "auto 1fr auto auto" }}>
    <span style={{ width: 22, height: 22, borderRadius: 5, background: "var(--ink)",
      display: "grid", placeItems: "center", color: "var(--terra)" }}>
      <I name="spark" size={11}/>
    </span>
    <div>
      <div style={{ display: "flex", gap: 6, alignItems: "baseline" }}>
        <code className="mono" style={{ fontSize: 10.5, color: "var(--mute)" }}>{id}</code>
        <span style={{ fontSize: 12.5, fontWeight: 500 }}>{title}</span>
      </div>
      <div className="mono" style={{ fontSize: 10, color: "var(--mute)", marginTop: 1 }}>agent run · {status}</div>
    </div>
    <span className="mono" style={{ fontSize: 10, color: "var(--ink-2)" }}>{dur}</span>
    <I name="arrow_right" size={11} style={{ color: "var(--mute)" }}/>
  </div>
);

const ReceiptCard = ({ hash, what, signer }) => (
  <div style={{ ...cardWrap,
    background: "color-mix(in oklab, var(--terra) 5%, var(--paper))",
    borderColor: "color-mix(in oklab, var(--terra) 30%, var(--line))" }}>
    <I name="audit" size={14} style={{ color: "var(--terra-2)" }}/>
    <div>
      <div style={{ fontSize: 12.5, fontWeight: 500 }}>{what}</div>
      <div className="mono" style={{ fontSize: 10, color: "var(--mute)", marginTop: 1 }}>signed by {signer} · receipt</div>
    </div>
    <code className="mono" style={{ fontSize: 10.5, color: "var(--terra-2)" }}>R·{hash}</code>
  </div>
);

const ReleaseCard = ({ v, notes }) => (
  <div style={cardWrap}>
    <I name="pkg" size={14} style={{ color: "var(--gold)" }}/>
    <div>
      <div style={{ fontSize: 12.5, fontWeight: 500 }}><span className="mono">{v}</span> released</div>
      <div className="mono" style={{ fontSize: 10, color: "var(--mute)", marginTop: 1 }}>{notes}</div>
    </div>
    <I name="arrow_right" size={11} style={{ color: "var(--mute)" }}/>
  </div>
);

const ThreadPreviewCard = ({ name, n, last }) => (
  <div style={cardWrap}>
    <I name="fork" size={14} style={{ color: "var(--plum)" }}/>
    <div>
      <div style={{ fontSize: 12.5, fontWeight: 500 }}>↳ branched to <span className="mono">#{name}</span></div>
      <div className="mono" style={{ fontSize: 10, color: "var(--mute)", marginTop: 1 }}>{n} replies · last {last}</div>
    </div>
    <I name="arrow_right" size={11} style={{ color: "var(--mute)" }}/>
  </div>
);

// ---------- COMPOSER ----------
const Composer = ({ placeholder = "Message #general", typing }) => (
  <div style={{ padding: "12px 22px 16px" }}>
    {typing && typing.length > 0 && (
      <div style={{ fontSize: 10.5, color: "var(--mute)", padding: "0 4px 6px",
        display: "flex", alignItems: "center", gap: 6 }}>
        <TypingDots/>
        <span>{typing.map(t => t.name).join(", ")} {typing.length === 1 ? "is" : "are"} typing…</span>
      </div>
    )}
    <div style={{ border: "1px solid var(--line)", borderRadius: 12, background: "var(--paper)", padding: "8px 12px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "4px 0 8px" }}>
        <button style={{ color: "var(--mute)" }}><I name="plus" size={14}/></button>
        <span style={{ flex: 1, fontSize: 13, color: "var(--mute-2)" }}>{placeholder}</span>
        <kbd className="mono" style={{ fontSize: 10, color: "var(--mute)", padding: "2px 5px", border: "1px solid var(--line)", borderRadius: 4 }}>↵</kbd>
      </div>
      <div style={{ display: "flex", gap: 4, color: "var(--mute)", paddingTop: 6, borderTop: "1px solid var(--line)" }}>
        <button style={{ padding: 4 }}><I name="code" size={13}/></button>
        <button style={{ padding: 4 }}><I name="doc" size={13}/></button>
        <button style={{ padding: 4 }}><I name="users" size={13}/></button>
        <button style={{ padding: 4, fontSize: 12, fontWeight: 600 }}>@</button>
        <div style={{ flex: 1 }}/>
        <ActionBtn><I name="sparkles" size={10}/> @releaser</ActionBtn>
        <ActionBtn primary>Send <I name="arrow_right" size={10}/></ActionBtn>
      </div>
    </div>
  </div>
);

const TypingDots = () => (
  <span style={{ display: "inline-flex", gap: 2 }}>
    {[0,1,2].map(i => (
      <span key={i} style={{
        width: 4, height: 4, borderRadius: 999, background: "var(--mute)",
        animation: "typing 1.2s ease-in-out infinite",
        animationDelay: i * 0.15 + "s",
      }}/>
    ))}
  </span>
);

// ---------- HUDDLE BAR ----------
const HuddleBar = ({ active = true, members = ["Mira","Devi","Jonas","@releaser"], speaking = "Mira", screenshare }) => active ? (
  <div style={{ padding: "10px 22px",
    background: "color-mix(in oklab, var(--sage) 10%, var(--paper))",
    borderBottom: "1px solid color-mix(in oklab, var(--sage) 30%, var(--line))",
    display: "grid", gridTemplateColumns: "auto 1fr auto auto", gap: 16, alignItems: "center" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <span style={{ width: 9, height: 9, borderRadius: 999, background: "var(--terra)",
        boxShadow: "0 0 0 0 var(--terra)", animation: "pulse 1.6s ease-out infinite" }}/>
      <span style={{ fontSize: 12, fontWeight: 600 }}>Live huddle</span>
      <span className="mono" style={{ fontSize: 10, color: "var(--mute)" }}>14:22</span>
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      {members.map((m, i) => (
        <span key={i} style={{ position: "relative",
          boxShadow: m === speaking ? "0 0 0 2px var(--sage-2)" : "0 0 0 2px var(--paper)",
          borderRadius: 999 }}>
          {m.startsWith("@")
            ? <AgentBadge name={m}/>
            : <Avatar name={m} size={24}/>}
        </span>
      ))}
      <span style={{ marginLeft: 6, fontSize: 11, color: "var(--ink-2)" }}>
        <b>{speaking}</b> speaking{screenshare ? <> · sharing <span className="mono">runner.rs</span></> : ""}
      </span>
    </div>
    <VoiceMeter/>
    <div style={{ display: "flex", gap: 4 }}>
      <ActionBtn><I name="layers" size={10}/></ActionBtn>
      <ActionBtn>Join</ActionBtn>
      <ActionBtn style={{ borderColor: "var(--terra-2)", color: "var(--terra-2)" }}>Leave</ActionBtn>
    </div>
  </div>
) : null;

const VoiceMeter = () => (
  <div style={{ display: "flex", alignItems: "flex-end", gap: 2, height: 16 }}>
    {[3,5,8,12,9,6,10,14,11,7,4].map((v, i) => (
      <div key={i} style={{ width: 2, height: v, background: "var(--sage-2)", borderRadius: 1, opacity: 0.3 + (v/14) * 0.7 }}/>
    ))}
  </div>
);

// keyframes (reused)
const _kf = document.createElement("style");
_kf.textContent = `
@keyframes pulse { 0% { box-shadow: 0 0 0 0 currentColor; opacity: 1; } 70% { box-shadow: 0 0 0 6px transparent; opacity: 0.6; } 100% { opacity: 1; } }
@keyframes typing { 0%,60%,100% { transform: translateY(0); opacity: 0.4; } 30% { transform: translateY(-3px); opacity: 1; } }
@keyframes drift  { 0% { transform: translateX(-4px);} 100% { transform: translateX(4px); } }
`;
document.head.appendChild(_kf);

// ---------- SAMPLE MESSAGES ----------
const MSG = {
  daily: [
    { author: "Mira Okafor", role: "steward", t: "09:14", body: "morning all. v0.18.2 is out — the connector race is gone. thanks @devi for the late-night turn-around.", reactions: [{e:"🌊",n:4},{e:"🙏",n:2}] },
    { author: "Devi Krishnan", role: "steward", t: "09:18", body: ["was a fun one. the fix is in ", { code: "runner/idempotency.rs" }, ". leaving the trace logs in for one cycle just in case."] },
    { author: "@releaser", agent: true, t: "09:22", body: ["📦 v0.18.2 published to crates.io and ghcr.io. signed receipt attached."],
      attachments: [{ kind: "release", v: "v0.18.2", notes: "race fix · serverless connector" }],
      receipt: "9LX1" },
    { author: "Amir Khoury", t: "09:31", body: ["nice. quick question: can we promote ", { code: "drift::clock" }, " to public? makes testing way easier — opened ", { mention: "#406" }, " for it."],
      attachments: [{ kind: "patch", id: "#406", title: "expose internal::clock for tests", author: "@amir", state: "review" }] },
    { author: "Jonas Vossen", role: "steward", t: "09:42", body: "fine by me as long as it's behind a feature flag. also — should we move passkey-rotation chatter to its own sub-room? it's been carrying #auth for two weeks.",
      thread: { label: "should we sub-room #auth/passkey-rotation?", n: 6 } },
    { author: "Mira Okafor", role: "steward", t: "09:48", body: ["yes. branched. continue there →"],
      attachments: [{ kind: "thread", name: "auth/passkey-rotation", n: 6, last: "12m ago" }] },
    { author: "@auditor", agent: true, t: "09:55", body: ["scheduled audit complete on ", { code: "main" }, ". 0 findings. SBOM unchanged from 0.18.1."],
      attachments: [{ kind: "receipt", hash: "R44L", what: "audit · clean", signer: "@auditor" }] },
    { author: "Lina Ferraro", t: "10:12", body: "+1 on promoting clock. cleaning up the test harness in tilelab needs it.", reactions: [{e:"👍",n:3,you:true}] },
    { author: "Devi Krishnan", role: "steward", t: "10:24", body: ["@releaser can you queue v0.18.3 for next thursday with #406 + #404 + the docs sweep? pre-approved by mira and me."] },
    { author: "@releaser", agent: true, t: "10:25", body: ["queued. v0.18.3 · thu may 16 · 14:00 UTC. waiting on #404 review and 1 more steward signature."],
      attachments: [{ kind: "run", id: "run-94c3", title: "release v0.18.3 (queued)", status: "waiting · 1/2 sigs", dur: "ETA 8d" }],
      highlight: true },
  ],
};

Object.assign(window, {
  ROOM_CHANNELS, ROOM_MEMBERS,
  ChannelSidebar, ChannelRow, RoomHeader, PresenceStack,
  Message, DayDivider, AgentBadge, renderBody,
  PatchCard, TaskCard, RunCard, ReceiptCard, ReleaseCard, ThreadPreviewCard, InlineCard,
  Composer, TypingDots, HuddleBar, VoiceMeter,
  MSG,
});
