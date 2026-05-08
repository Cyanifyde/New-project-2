// V2 — Steward / moderator view
const RoomV2 = () => {
  const flagged = { author: "Kai Yamamoto", role: "guest", t: "10:31",
    body: "wait actually who is paying for the audit budget. is this really sustainable??",
    flagged: { reason: "off-topic · 2 reports", by: "@auditor (auto) · 1 member" } };
  return (
    <div className="cairn-app" style={{ width: 1280, height: 880, background: "var(--bg)", display: "flex" }}>
      <ChannelSidebar/>
      <section style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <RoomHeader mod ext={
          <ActionBtn primary><I name="shield" size={10}/> Mod tools</ActionBtn>
        }/>
        {/* Mod banner */}
        <div style={{ padding: "10px 22px",
          background: "color-mix(in oklab, var(--terra) 8%, var(--paper))",
          borderBottom: "1px solid color-mix(in oklab, var(--terra) 30%, var(--line))",
          display: "grid", gridTemplateColumns: "auto 1fr auto auto auto", gap: 14, alignItems: "center", fontSize: 12 }}>
          <I name="shield" size={14} style={{ color: "var(--terra-2)" }}/>
          <span><b>1 message flagged</b> · 2 reports + auto-trigger from <b>@auditor</b> · quorum needed: <b>2 of 3 stewards</b></span>
          <ActionBtn>Dismiss</ActionBtn>
          <ActionBtn>Soft-hide</ActionBtn>
          <ActionBtn primary>Vote to remove (1/2)</ActionBtn>
        </div>
        <div style={{ flex: 1, overflow: "hidden", paddingTop: 4 }}>
          <DayDivider label="Today · Thu, May 8"/>
          {MSG.daily.slice(0, 4).map((m, i) => <Message key={i} m={m}/>)}
          {/* Flagged msg */}
          <div style={{ position: "relative", borderLeft: "3px solid var(--terra)", margin: "6px 0",
            background: "color-mix(in oklab, var(--terra) 4%, transparent)" }}>
            <Message m={flagged}/>
            <div style={{ padding: "4px 22px 10px 78px", fontSize: 11, color: "var(--terra-2)",
              display: "flex", gap: 8, alignItems: "center" }}>
              <I name="flag" size={11}/>
              <span><b>Flagged:</b> {flagged.flagged.reason} · pending review by {flagged.flagged.by}</span>
              <ActionBtn style={{ marginLeft: "auto" }}>Approve</ActionBtn>
              <ActionBtn>Hide</ActionBtn>
              <ActionBtn>Warn @kai</ActionBtn>
            </div>
          </div>
          {MSG.daily.slice(6, 8).map((m, i) => <Message key={"b"+i} m={m}/>)}
        </div>
        <Composer/>
      </section>
      {/* Steward rail */}
      <aside style={{ width: 256, background: "var(--paper)", borderLeft: "1px solid var(--line)" }}>
        <div style={{ padding: "14px 16px", borderBottom: "1px solid var(--line)" }}>
          <div className="display" style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--mute)" }}>Mod queue · 3 open</div>
        </div>
        <ModItem who="@kai"   what="off-topic spam · #general"  age="2m" votes="1/2"/>
        <ModItem who="@noor"  what="duplicate post · #docs"     age="14m" votes="0/2"/>
        <ModItem who="@rio"   what="link to private repo"       age="1h" votes="2/2 · executed"/>
        <div style={{ padding: "14px 16px", borderTop: "1px solid var(--line)" }}>
          <div className="display" style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--mute)", marginBottom: 8 }}>Receipted actions · 24h</div>
          <ReceiptsRibbon receipts={[
            { t: "07:14", what: "@rio msg removed",       hash: "R·M2P", color: "var(--terra-2)" },
            { t: "01:21", what: "@noor warned",            hash: "R·N0X", color: "var(--gold)" },
            { t: "yesterday", what: "ban appeal granted", hash: "R·8AS", color: "var(--sage)" },
          ]}/>
        </div>
        <div style={{ padding: "14px 16px", borderTop: "1px solid var(--line)" }}>
          <div className="display" style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--mute)", marginBottom: 8 }}>Co-stewards online</div>
          {[{ n: "Mira Okafor", h: "@mira" },{ n: "Devi Krishnan", h: "@devi" },{ n: "Jonas Vossen", h: "@jonas", off: true }].map(s => (
            <div key={s.h} style={{ padding: "6px 4px", display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 9, alignItems: "center" }}>
              <Avatar name={s.n} size={24}/>
              <div>
                <div style={{ fontSize: 12 }}>{s.n}</div>
                <div className="mono" style={{ fontSize: 9.5, color: "var(--mute)" }}>{s.h}</div>
              </div>
              <span style={{ width: 7, height: 7, borderRadius: 999, background: s.off ? "var(--mute-2)" : "var(--sage)" }}/>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
};

const ModItem = ({ who, what, age, votes }) => (
  <div style={{ padding: "10px 16px", borderBottom: "1px solid var(--line)" }}>
    <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
      <span style={{ fontSize: 12, fontWeight: 600 }}>{who}</span>
      <span className="mono" style={{ fontSize: 10, color: "var(--mute)", marginLeft: "auto" }}>{age}</span>
    </div>
    <div style={{ fontSize: 11.5, color: "var(--ink-2)", marginTop: 2 }}>{what}</div>
    <div style={{ fontSize: 10.5, color: "var(--mute)", marginTop: 4, fontFamily: "var(--font-mono)" }}>quorum {votes}</div>
  </div>
);

window.RoomV2 = RoomV2;
