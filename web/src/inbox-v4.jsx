// V4 — Focus mode: single item filling the screen
const InboxV4 = () => {
  const it = INBOX.items[0]; // i1 review

  return (
    <InboxShell searchValue="focus mode · 1 of 12">
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 280px", minHeight: 0 }}>
        {/* Center stage */}
        <div style={{ padding: "30px 60px 20px", display: "flex", flexDirection: "column", overflow: "auto" }}>
          {/* Position bar */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 22 }}>
            <span className="chip terra"><I name="sparkles" size={11}/> Focus mode</span>
            <div style={{ display: "flex", gap: 4, flex: 1 }}>
              {Array(12).fill(0).map((_,i) => (
                <span key={i} style={{
                  flex: 1, height: 3, borderRadius: 2,
                  background: i === 0 ? "var(--terra)" : i < 3 ? "var(--ink)" : "var(--line-2)",
                  opacity: i === 0 ? 1 : i < 3 ? 0.7 : 0.4,
                }}/>
              ))}
            </div>
            <span className="mono tnum" style={{ fontSize: 11, color: "var(--mute)" }}>1 / 12</span>
            <ActionBtn>Exit focus <Kbd dim>⎋</Kbd></ActionBtn>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
            <KindBadge kind="review" />
            <PriorityDot urgency="high" />
            <span style={{ fontSize: 12, color: "var(--mute)" }}>· P0 · blocking 3 dependents · SLA 1h 47m</span>
          </div>

          <h1 className="display" style={{ fontSize: 30, fontWeight: 600, letterSpacing: "-0.022em", margin: "0 0 8px", lineHeight: 1.2 }}>
            {it.title}
          </h1>
          <div style={{ fontSize: 13, color: "var(--mute)", marginBottom: 22, display: "flex", alignItems: "center", gap: 10 }}>
            <Avatar name="Devi Krishnan" size={22} />
            <span><b style={{ color: "var(--ink-2)" }}>@devi</b> opened 14m ago in <span className="mono" style={{ color: "var(--ink-2)" }}>{it.repo}</span></span>
            <span>· branch <span className="mono" style={{ color: "var(--ink-2)" }}>passkey-bound</span> → <span className="mono" style={{ color: "var(--ink-2)" }}>main</span></span>
          </div>

          {/* PR description excerpt */}
          <div style={{ padding: 18, background: "var(--paper)", border: "1px solid var(--line)", borderRadius: 12, marginBottom: 16 }}>
            <p style={{ margin: "0 0 10px", fontSize: 14, lineHeight: 1.6, color: "var(--ink-2)" }}>
              Binds migration runs to a passkey-signed receipt so a stolen <span className="mono" style={{ color: "var(--ink)" }}>DATABASE_URL</span> can't replay schema changes.
              The runner now requires a <span className="mono" style={{ color: "var(--ink)" }}>WebAuthn assertion</span> in the request envelope; falls back to <span className="mono" style={{ color: "var(--ink)" }}>--unsigned</span> for local dev.
            </p>
            <div style={{ display: "flex", gap: 14, fontSize: 11, color: "var(--mute)" }}>
              <span><b style={{ color: "var(--sage-2)" }}>+182</b> / <b style={{ color: "var(--terra-2)" }}>-44</b></span>
              <span>2 files</span>
              <span>8 comments</span>
              <span>3 reviewers</span>
            </div>
          </div>

          {/* File diff snippet */}
          <div style={{ padding: 0, background: "var(--paper)", border: "1px solid var(--line)", borderRadius: 12, marginBottom: 16, overflow: "hidden" }}>
            <div style={{ padding: "10px 14px", borderBottom: "1px solid var(--line)", display: "flex", alignItems: "center", gap: 10, background: "var(--bg-2)" }}>
              <I name="code" size={13} style={{ color: "var(--mute)" }}/>
              <code className="mono" style={{ fontSize: 12, color: "var(--ink)" }}>src/runner/idempotency.rs</code>
              <span className="mono" style={{ fontSize: 10, color: "var(--mute)" }}>· 64 lines · +18 / -2</span>
            </div>
            <div className="mono" style={{ fontSize: 11, color: "var(--ink-2)", lineHeight: 1.65, padding: "10px 0" }}>
              {[
                ["",  "  pub fn ensure_once<T: Migration>("],
                ["",  "    ctx: &mut Ctx,"],
                ["-", "    m: &T,"],
                ["+", "    m: &T,"],
                ["+", "    receipt: &SignedReceipt,"],
                ["",  "  ) -> Result<Outcome> {"],
                ["+", "    receipt.verify(&ctx.pubkey)?;"],
                ["",  "    let h = m.fingerprint();"],
                ["",  "    if ctx.ledger.has(&h) {"],
                ["",  "      return Ok(Outcome::AlreadyApplied);"],
                ["",  "    }"],
                ["+", "    ctx.ledger.append(&h, receipt.signer())?;"],
                ["",  "    m.up(ctx)"],
                ["",  "  }"],
              ].map((r,i) => (
                <div key={i} style={{
                  display: "grid", gridTemplateColumns: "44px 18px 1fr",
                  background: r[0] === "+" ? "color-mix(in oklab, var(--sage) 10%, transparent)" :
                              r[0] === "-" ? "color-mix(in oklab, var(--terra) 10%, transparent)" : "transparent",
                  paddingRight: 12,
                }}>
                  <span style={{ textAlign: "right", color: "var(--mute)", paddingRight: 12, fontSize: 10 }}>{i+1}</span>
                  <span style={{ color: r[0] === "+" ? "var(--sage-2)" : r[0] === "-" ? "var(--terra-2)" : "var(--mute-2)", fontWeight: 700 }}>{r[0] || " "}</span>
                  <span>{r[1]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CI + checks */}
          <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
            <CheckChip name="cargo test" state="ok" time="42s"/>
            <CheckChip name="clippy" state="ok" time="18s"/>
            <CheckChip name="integration-edge" state="warn" time="2m" detail="1 flaky"/>
            <CheckChip name="audit (cargo-deny)" state="ok" time="6s"/>
            <CheckChip name="passkey verify" state="ok" time="—" detail="cosigned by @devi"/>
          </div>

          {/* Quick reply */}
          <div style={{ padding: 14, border: "1px solid var(--line)", borderRadius: 12, background: "var(--paper)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
              <Avatar name="Mira Okafor" size={22} />
              <span className="display" style={{ fontSize: 12, fontWeight: 600 }}>Quick reply <span className="mono" style={{ color: "var(--mute)", fontWeight: 400 }}>· markdown</span></span>
              <div style={{ flex: 1 }}/>
              <span className="chip ghost"><I name="sparkles" size={10}/> Suggested: "LGTM, but please add a test for the unsigned fallback path."</span>
            </div>
            <div style={{
              padding: "10px 12px", border: "1px dashed var(--line-2)", borderRadius: 8,
              fontSize: 13, color: "var(--mute)", fontFamily: "var(--font-mono)", minHeight: 60,
            }}>type to reply… <span style={{ color: "var(--ink-2)" }}>|</span></div>
          </div>
        </div>

        {/* Right rail: actions + next preview */}
        <aside style={{ borderLeft: "1px solid var(--line)", padding: "30px 20px", background: "var(--bg-2)", display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <button style={{
              padding: "12px 14px", borderRadius: 10,
              background: "var(--ink)", color: "var(--bg)", fontWeight: 600, fontSize: 13,
              display: "inline-flex", alignItems: "center", justifyContent: "space-between", gap: 6,
            }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}><I name="check" size={13} sw={2.5}/> Approve & merge</span>
              <Kbd dim>⏎</Kbd>
            </button>
            <ActionBtn style={{ padding: "10px 12px", justifyContent: "space-between" }}><span><I name="audit" size={11}/> Request changes</span><Kbd dim>R</Kbd></ActionBtn>
            <ActionBtn style={{ padding: "10px 12px", justifyContent: "space-between" }}><span><I name="users" size={11}/> Delegate to @jonas</span><Kbd dim>d</Kbd></ActionBtn>
            <ActionBtn style={{ padding: "10px 12px", justifyContent: "space-between" }}><span><I name="clock" size={11}/> Snooze 4h</span><Kbd dim>s</Kbd></ActionBtn>
            <ActionBtn style={{ padding: "10px 12px", justifyContent: "space-between" }}><span><I name="x" size={11}/> Skip · keep open</span><Kbd dim>n</Kbd></ActionBtn>
          </div>

          {/* Why this priority */}
          <div style={{ padding: 14, borderRadius: 10, background: "var(--paper)", border: "1px solid var(--line)" }}>
            <div className="display" style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--mute)", marginBottom: 8 }}>Why this is #1</div>
            <ul style={{ margin: 0, padding: "0 0 0 14px", fontSize: 12, color: "var(--ink-2)", lineHeight: 1.6 }}>
              <li>Blocks 3 dependent orgs (drift is a load-bearing dep)</li>
              <li>SLA window closing in 1h 47m</li>
              <li>Author is on call · awaiting your sign-off</li>
              <li>Touches a /auth file you've reviewed 12× before</li>
            </ul>
          </div>

          {/* Up next preview */}
          <div style={{ marginTop: "auto" }}>
            <div className="display" style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--mute)", marginBottom: 8 }}>Up next <Kbd dim>j</Kbd></div>
            <div style={{ padding: 12, border: "1px solid var(--line)", borderRadius: 10, background: "var(--paper)", opacity: 0.85 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                <KindBadge kind="ci" mini/>
                <span className="mono" style={{ fontSize: 10, color: "var(--mute)" }}>2 / 12</span>
              </div>
              <div className="display" style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.3 }}>CI failed · meadow/auth — main</div>
              <div className="mono" style={{ fontSize: 10, color: "var(--mute)", marginTop: 4 }}>blocks deploy · 11m old</div>
            </div>
          </div>
        </aside>
      </div>
    </InboxShell>
  );
};

const CheckChip = ({ name, state, time, detail }) => {
  const cfg = state === "ok" ? { icon: "check", color: "var(--sage)" }
            : state === "warn" ? { icon: "flag", color: "var(--gold)" }
            : { icon: "x", color: "var(--terra-2)" };
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 6,
      padding: "5px 9px", borderRadius: 7,
      background: "var(--paper)", border: "1px solid var(--line)",
      fontSize: 11, color: "var(--ink-2)",
    }}>
      <I name={cfg.icon} size={11} sw={2.4} style={{ color: cfg.color }}/>
      <span style={{ fontWeight: 600 }}>{name}</span>
      <span className="mono" style={{ color: "var(--mute)", fontSize: 10 }}>{time}</span>
      {detail && <span style={{ color: cfg.color, fontSize: 10 }}>· {detail}</span>}
    </span>
  );
};

window.InboxV4 = InboxV4;
window.CheckChip = CheckChip;
