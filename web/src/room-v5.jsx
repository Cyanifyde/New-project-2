// V5 — Branching thread as its own sub-room
const THREAD_MSGS = [
  { author: "Jonas Vossen", role: "steward", t: "09:42", body: "ok branching this off so #auth doesn't drown. context: passkey rotation policy — should we require 24h time-lock on key rotation, or only on revocation?" },
  { author: "Mira Okafor", role: "steward", t: "09:44", body: ["i lean rotation = no lock (operational), revocation = 24h (anti-foot-gun). the failure modes are asymmetric."] },
  { author: "Devi Krishnan", role: "steward", t: "09:46", body: ["agree. but we should still emit a receipt and a notification on rotation. silent rotations are scary."] },
  { author: "@auditor", agent: true, t: "09:50", body: ["for reference: NIST 800-63 treats rotation and revocation as separate events. CARIN wallet treats them the same. you'd be in the NIST camp."],
    attachments: [{ kind: "receipt", hash: "REF1", what: "policy reference attached", signer: "@auditor" }] },
  { author: "Amir Khoury", t: "09:58", body: ["question: does the rotation need quorum? feels heavy if i'm rotating my own personal passkey."] },
  { author: "Mira Okafor", role: "steward", t: "10:02", body: "self-rotation = self-sign. quorum only when rotating a *project* key (custody). that's the meaningful distinction." },
];

const RoomV5 = () => (
  <div className="cairn-app" style={{ width: 1280, height: 880, background: "var(--bg)", display: "flex" }}>
    <ChannelSidebar active="passkey-rotation"/>
    <section style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
      {/* Thread breadcrumb */}
      <div style={{ padding: "10px 22px", background: "var(--bg-2)", borderBottom: "1px solid var(--line)",
        display: "flex", alignItems: "center", gap: 8, fontSize: 12 }}>
        <I name="fork" size={11} style={{ color: "var(--terra)" }}/>
        <span style={{ color: "var(--mute)" }}>branched from</span>
        <a className="lnk mono" style={{ color: "var(--ink-2)" }}>#auth</a>
        <I name="chevron_r" size={10} style={{ color: "var(--mute)" }}/>
        <a className="lnk mono" style={{ color: "var(--ink-2)" }}>"should we sub-room…"</a>
        <I name="chevron_r" size={10} style={{ color: "var(--mute)" }}/>
        <span className="mono" style={{ color: "var(--terra-2)", fontWeight: 600 }}>#auth/passkey-rotation</span>
        <span style={{ flex: 1 }}/>
        <ActionBtn><I name="arrow_up" size={10}/> Up to #auth</ActionBtn>
      </div>
      <header style={{ padding: "16px 22px", borderBottom: "1px solid var(--line)", background: "var(--paper)" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
          <I name="fork" size={16} style={{ color: "var(--terra)" }}/>
          <h2 className="display" style={{ fontSize: 18, fontWeight: 600, letterSpacing: "-0.015em", margin: 0 }}>passkey-rotation</h2>
          <span className="chip ghost mono">sub-room · 6 messages · 4 stewards</span>
        </div>
        <div style={{ fontSize: 12, color: "var(--mute)", marginTop: 4 }}>
          Decide: separate policies for rotation vs. revocation. Outcome will become an RFC and graduate back to <span className="mono" style={{ color: "var(--ink-2)" }}>#auth</span>.
        </div>
      </header>
      {/* Thread context strip */}
      <div style={{ padding: "10px 22px", borderBottom: "1px solid var(--line)",
        background: "color-mix(in oklab, var(--terra) 4%, var(--paper))",
        display: "grid", gridTemplateColumns: "auto 1fr auto auto", gap: 12, alignItems: "center" }}>
        <I name="pin" size={12} style={{ color: "var(--terra-2)" }}/>
        <span style={{ fontSize: 12 }}>Pinned: <a className="lnk">RFC-2025-04 draft</a> · linked patch <span className="mono" style={{ color: "var(--terra-2)" }}>#412</span> · key rotation governance proposal <span className="mono" style={{ color: "var(--terra-2)" }}>GP-014</span></span>
        <span className="chip terra" style={{ fontSize: 10 }}>open</span>
        <ActionBtn><I name="check" size={10}/> Resolve & graduate</ActionBtn>
      </div>
      <div style={{ flex: 1, overflow: "hidden", paddingTop: 4, position: "relative" }}>
        {/* Thread spine */}
        <div style={{ position: "absolute", left: 38, top: 16, bottom: 16, width: 2, background: "color-mix(in oklab, var(--terra) 30%, var(--line))" }}/>
        {THREAD_MSGS.map((m, i) => (
          <div key={i} style={{ position: "relative" }}>
            <span style={{ position: "absolute", left: 33, top: 18, width: 12, height: 12, borderRadius: 999,
              background: m.agent ? "var(--ink)" : "var(--paper)",
              border: "2px solid " + (m.agent ? "var(--terra)" : "var(--terra-2)"), zIndex: 1 }}/>
            <Message m={m}/>
          </div>
        ))}
      </div>
      <Composer placeholder="Reply in #auth/passkey-rotation"/>
    </section>
    {/* Right: outcome scratchpad */}
    <aside style={{ width: 264, background: "var(--paper)", borderLeft: "1px solid var(--line)" }}>
      <div style={{ padding: "14px 16px", borderBottom: "1px solid var(--line)" }}>
        <div className="display" style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--mute)", marginBottom: 6 }}>Crystallizing decision</div>
        <div style={{ fontSize: 11.5, color: "var(--mute)", marginBottom: 10 }}>auto-summarized from thread · editable by stewards</div>
        {[
          ["Rotation", "no time-lock · self-sign · receipt + notify", "var(--sage)"],
          ["Revocation", "24h time-lock · 2-of-3 quorum",              "var(--terra)"],
          ["Project keys", "quorum required for both",                  "var(--gold)"],
        ].map(([k, v, c], i) => (
          <div key={i} style={{ padding: "8px 0", borderTop: i ? "1px solid var(--line)" : "none" }}>
            <div className="mono" style={{ fontSize: 9.5, color: c, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em" }}>{k}</div>
            <div style={{ fontSize: 11.5, color: "var(--ink-2)", marginTop: 2 }}>{v}</div>
          </div>
        ))}
      </div>
      <div style={{ padding: "14px 16px", borderBottom: "1px solid var(--line)" }}>
        <div className="display" style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--mute)", marginBottom: 8 }}>Stewards in thread · 3/3 quorum</div>
        {[{n:"Mira Okafor",ok:"agree"},{n:"Devi Krishnan",ok:"agree"},{n:"Jonas Vossen",ok:"agree"}].map(s => (
          <div key={s.n} style={{ padding: "5px 0", display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 8, alignItems: "center" }}>
            <Avatar name={s.n} size={22}/>
            <span style={{ fontSize: 11.5 }}>{s.n}</span>
            <span className="chip sage" style={{ fontSize: 10 }}><I name="check" size={9}/> {s.ok}</span>
          </div>
        ))}
      </div>
      <div style={{ padding: "14px 16px" }}>
        <ActionBtn primary style={{ width: "100%", justifyContent: "center" }}>
          Graduate as RFC-2025-04 →
        </ActionBtn>
        <div className="mono" style={{ fontSize: 10, color: "var(--mute)", marginTop: 6, textAlign: "center" }}>
          will close sub-room · receipt R·8K2P
        </div>
      </div>
    </aside>
  </div>
);
window.RoomV5 = RoomV5;
