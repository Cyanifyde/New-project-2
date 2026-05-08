// V6 — Session warning lock screen (full-page)
const AuthV6Lock = () => (
  <AuthStage flush>
    {/* The locked app sits underneath, dimmed */}
    <div style={{ position: "absolute", inset: 0, paddingTop: 60, zIndex: 0,
      pointerEvents: "none", opacity: 0.55, filter: "blur(2px) saturate(0.7)" }}>
      <FakeAppShell />
    </div>

    {/* Center lock card */}
    <main style={{
      position: "absolute", inset: 0, paddingTop: 60,
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 2,
    }}>
      <div style={{
        width: 520, padding: "32px 32px 28px",
        background: "var(--paper)", border: "1px solid var(--line)", borderRadius: 22,
        boxShadow: "0 1px 0 var(--line-2), 0 40px 80px -40px rgba(40,30,20,.30)",
        textAlign: "center",
      }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 18 }}>
          <CountdownRing seconds={42} />
        </div>

        <div className="mono" style={{ color: "var(--terra-2)", marginBottom: 6, fontSize: 10, letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 600 }}>session expiring</div>
        <h1 className="display" style={{ fontSize: 26, fontWeight: 600, letterSpacing: "-0.022em", margin: "0 0 8px", lineHeight: 1.2 }}>
          Still there, Mira?
        </h1>
        <div style={{ fontSize: 13, color: "var(--mute)", lineHeight: 1.55, maxWidth: 380, margin: "0 auto 20px" }}>
          You've been idle for 14 minutes. We'll lock this device in 42 seconds and ask for your passkey when you come back.
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, maxWidth: 380, margin: "0 auto" }}>
          <button style={{
            padding: "13px 14px", borderRadius: 12,
            background: "var(--ink)", color: "var(--bg)", fontWeight: 600, fontSize: 13,
            display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 6,
          }}>Stay signed in</button>
          <button style={{
            padding: "13px 14px", borderRadius: 12, border: "1px solid var(--line)",
            color: "var(--ink-2)", fontWeight: 600, fontSize: 13,
          }}>Sign out now</button>
        </div>

        <div style={{ marginTop: 22, padding: "14px 16px", borderTop: "1px solid var(--line)",
          textAlign: "left", display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 12, alignItems: "center" }}>
          <span style={{
            width: 30, height: 30, borderRadius: 8, background: "var(--bg-3)",
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            color: "var(--ink-2)",
          }}><I name="users" size={15}/></span>
          <div>
            <div className="display" style={{ fontSize: 12, fontWeight: 600 }}>3 unsaved drafts in this session</div>
            <div style={{ fontSize: 11, color: "var(--mute)" }}>
              We'll keep them encrypted on this device for 7 days while you're away.
            </div>
          </div>
          <a className="lnk" style={{ fontSize: 12 }}>review</a>
        </div>
      </div>
    </main>

    {/* Right-side floating receipt */}
    <aside style={{
      position: "absolute", top: 100, right: 32, zIndex: 3,
      width: 260, padding: "16px 18px",
      background: "var(--paper)", border: "1px solid var(--line)", borderRadius: 14,
      fontSize: 11, color: "var(--ink-2)",
      boxShadow: "0 12px 28px -12px rgba(40,30,20,.18)",
    }}>
      <div className="display" style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--mute)", marginBottom: 10 }}>This session</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
        <Row k="signed in" v="14 min ago" />
        <Row k="device" v="MacBook Pro" />
        <Row k="city" v="Porto, PT" />
        <Row k="passkey" v="Touch ID · this device" />
        <Row k="trust" v={<span className="chip sage" style={{ fontSize: 10 }}><I name="check" size={9} sw={3}/> high</span>} />
        <Row k="ttl" v={<span className="mono" style={{ color: "var(--terra-2)" }}>00:42</span>} />
      </div>
      <div style={{ marginTop: 14, paddingTop: 12, borderTop: "1px solid var(--line)" }}>
        <Sparkline data={[3,4,5,4,3,2,2,3,5,4,3,1]} w={216} h={28} stroke="var(--terra)" />
        <div className="mono" style={{ fontSize: 9, color: "var(--mute)", marginTop: 4 }}>activity · last 14m</div>
      </div>
    </aside>
  </AuthStage>
);

const Row = ({ k, v }) => (
  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
    <span className="mono" style={{ color: "var(--mute)", fontSize: 10 }}>{k}</span>
    <span style={{ fontSize: 11 }}>{v}</span>
  </div>
);

// Countdown ring with terra accent
const CountdownRing = ({ seconds = 42, total = 60 }) => {
  const r = 38, c = 2 * Math.PI * r;
  const off = c * (1 - seconds / total);
  return (
    <div style={{ position: "relative", width: 100, height: 100 }}>
      <svg width="100" height="100" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r={r} fill="none" stroke="var(--bg-3)" strokeWidth="6" />
        <circle cx="50" cy="50" r={r} fill="none" stroke="var(--terra)" strokeWidth="6"
          strokeDasharray={c} strokeDashoffset={off} strokeLinecap="round"
          transform="rotate(-90 50 50)" />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center",
        flexDirection: "column", gap: 0 }}>
        <span className="display tnum" style={{ fontSize: 26, fontWeight: 700, letterSpacing: "-0.025em", lineHeight: 1 }}>{seconds}</span>
        <span className="mono" style={{ fontSize: 9, color: "var(--mute)", textTransform: "uppercase", letterSpacing: "0.06em" }}>seconds</span>
      </div>
    </div>
  );
};

// Stand-in for the dimmed app behind the lock
const FakeAppShell = () => (
  <div style={{ width: "100%", height: "100%", padding: "0 32px",
    display: "grid", gridTemplateColumns: "200px 1fr 280px", gap: 20 }}>
    <div style={{ background: "var(--paper)", border: "1px solid var(--line)", borderRadius: 12 }} />
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {[0,1,2,3].map(i => (
        <div key={i} style={{
          padding: 16, background: "var(--paper)", border: "1px solid var(--line)", borderRadius: 12,
          height: 90,
        }}>
          <div style={{ width: "30%", height: 14, background: "var(--bg-3)", borderRadius: 4, marginBottom: 8 }} />
          <div style={{ width: "60%", height: 8, background: "var(--bg-3)", borderRadius: 4, marginBottom: 6 }} />
          <div style={{ width: "45%", height: 8, background: "var(--bg-3)", borderRadius: 4 }} />
        </div>
      ))}
    </div>
    <div style={{ background: "var(--paper)", border: "1px solid var(--line)", borderRadius: 12 }} />
  </div>
);

window.AuthV6Lock = AuthV6Lock;
