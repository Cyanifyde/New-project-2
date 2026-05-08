// V4 — VENDOR / MARKETPLACE SELLER (public buyer POV)
// Heavy marketplace trust: deals, disputes, stake, refund history, SLA.
const ProfileV4 = () => {
  const seed = "vendor-lighthouse-ci";
  return (
    <Passport kind="Vendor · marketplace seller" docNo="V-LHTH4-CI002" issued="2024-01-08"
      accent="var(--gold)"
      mrz={[
        "V<<LIGHTHOUSE<CI<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<",
        "DEALS<142<DISPUTES<2<STAKE<EUR18000<<<<<<<<<<<<3",
      ]}>
      <div style={{ padding: "26px 36px", display: "grid", gridTemplateColumns: "auto 1fr 320px", gap: 28, alignItems: "start" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
          <Identicon seed={seed} size={140}/>
          <SubjectStamp kind="vendor" verified/>
        </div>
        <div>
          <div className="mono" style={{ fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--mute)", marginBottom: 6 }}>Marketplace seller · in good standing</div>
          <h1 className="display" style={{ fontSize: 40, fontWeight: 600, letterSpacing: "-0.025em", margin: "0 0 4px", lineHeight: 1.05 }}>Lighthouse CI</h1>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 13, color: "var(--ink-2)", marginBottom: 18 }}>
            <span className="mono">@lighthouse-ci</span>
            <span style={{ width: 3, height: 3, borderRadius: 999, background: "var(--line-2)" }}/>
            <span>seller since 2024</span>
            <span style={{ width: 3, height: 3, borderRadius: 999, background: "var(--line-2)" }}/>
            <span>3 listings · 142 deals</span>
          </div>
          <p style={{ fontSize: 14, color: "var(--ink-2)", lineHeight: 1.6, margin: "0 0 18px", maxWidth: 560 }}>
            Continuous-integration runners with deterministic builds and audited base images. We refund within 7 days, no questions, on any failed run we couldn't reproduce.
          </p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <RiskTier tier="low"/>
            <span className="chip ghost mono">142 deals · 2 disputes · 0 lost</span>
            <span className="chip ghost mono">€18,000 stake</span>
            <span className="chip ghost mono">SLA 99.94%</span>
          </div>
        </div>
        <aside style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <button style={{ padding: "10px 14px", borderRadius: 10, background: "var(--ink)", color: "var(--bg)", fontWeight: 600, fontSize: 13 }}>Buy from this vendor</button>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            <ActionBtn><I name="users" size={11}/> Vouch</ActionBtn>
            <ActionBtn><I name="bookmark" size={11}/> Save</ActionBtn>
            <ActionBtn><I name="share" size={11}/> Message</ActionBtn>
            <ActionBtn danger><I name="scale" size={11}/> Open dispute</ActionBtn>
          </div>
          <div style={{ padding: 12, background: "color-mix(in oklab, var(--gold) 6%, var(--paper))", border: "1px solid color-mix(in oklab, var(--gold) 30%, var(--line))", borderRadius: 10 }}>
            <div className="display" style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--gold)", marginBottom: 4 }}>Stake escrowed</div>
            <div className="display tnum" style={{ fontSize: 22, fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1 }}>€ 18,000</div>
            <div style={{ fontSize: 10, color: "var(--mute)", marginTop: 2 }}>auto-slashed if dispute is upheld</div>
          </div>
        </aside>
      </div>

      <div style={{ padding: "0 36px 18px", display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 14 }}>
        <Stat label="Deals closed" value="142" sub="last 12mo" trend={[3,5,4,6,8,7,12,14,11,16,18,20]} color="var(--ink)"/>
        <Stat label="Disputes" value="2" sub="0 upheld · 2 settled" trend={[0,0,0,1,0,0,0,1,0,0,0,0]} color="var(--terra-2)"/>
        <Stat label="Refund rate" value="2.1%" sub="3 of 142 · within SLA" trend={[2,2,3,1,3,2,2,1,2,3,2,2]} color="var(--gold)"/>
        <Stat label="Median delivery" value="42m" sub="vs 2h industry" trend={[58,55,50,48,46,45,42,42,40,42,41,42]} color="var(--sage)"/>
      </div>

      <div style={{ padding: "0 36px 18px", display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 28 }}>
        <div>
          <SectionHeader n="1">Recent deals</SectionHeader>
          <DealRow buyer="@drift" item="lighthouse-runner v2.4 · 1mo" amt="€420" status="completed" rating={5} note="Receipt cleared. Caught a flaky test we'd been chasing for weeks."/>
          <DealRow buyer="@brisk" item="lighthouse-runner v2.4 · 6mo" amt="€2,200" status="active" rating={null} note="Currently in escrow · 4 of 6 months delivered"/>
          <DealRow buyer="@harbor" item="audited-image · ubuntu-24" amt="€180" status="completed" rating={5}/>
          <DealRow buyer="@anchor" item="lighthouse-runner v2.4 · 3mo" amt="€1,100" status="disputed" rating={3} note="Buyer claimed 2 missed runs · settled 50/50 from stake"/>
          <DealRow buyer="@oak" item="lighthouse-runner v2.4 · 1mo" amt="€420" status="completed" rating={4}/>
        </div>
        <div>
          <SectionHeader n="2">Disputes &amp; outcomes · 2 lifetime</SectionHeader>
          <div style={{ padding: 14, border: "1px solid var(--line)", borderRadius: 10, background: "var(--paper)", marginBottom: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
              <span className="chip" style={{ background: "var(--gold)", color: "#fff", borderColor: "var(--gold)" }}>settled · 50/50</span>
              <code className="mono" style={{ fontSize: 10, color: "var(--mute)" }}>D-2025-04-anchor</code>
            </div>
            <div style={{ fontSize: 12.5, color: "var(--ink-2)", lineHeight: 1.5 }}>
              <b>@anchor</b> reported 2 missed runs over 90 days. Logs partially supported claim (1 confirmed). Arbiter <span className="mono">@harbor</span> split the stake.
            </div>
          </div>
          <div style={{ padding: 14, border: "1px solid var(--line)", borderRadius: 10, background: "var(--paper)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
              <span className="chip" style={{ background: "var(--sage)", color: "#fff", borderColor: "var(--sage)" }}>resolved · in vendor's favor</span>
              <code className="mono" style={{ fontSize: 10, color: "var(--mute)" }}>D-2024-09-novel</code>
            </div>
            <div style={{ fontSize: 12.5, color: "var(--ink-2)", lineHeight: 1.5 }}>
              <b>@novel</b> requested refund after delivery completed. Receipt evidence clear. Stake returned in full.
            </div>
          </div>
        </div>
      </div>
    </Passport>
  );
};

const Stat = ({ label, value, sub, trend, color }) => (
  <div style={{ padding: 14, border: "1px solid var(--line)", borderRadius: 10, background: "var(--paper)" }}>
    <div className="display" style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--mute)", marginBottom: 4 }}>{label}</div>
    <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
      <span className="display tnum" style={{ fontSize: 26, fontWeight: 600, letterSpacing: "-0.02em" }}>{value}</span>
      <Sparkline data={trend} stroke={color} w={70} h={22}/>
    </div>
    <div style={{ fontSize: 10.5, color: "var(--mute)", marginTop: 4 }}>{sub}</div>
  </div>
);

const DealRow = ({ buyer, item, amt, status, rating, note }) => {
  const sCfg = status === "completed" ? { c: "var(--sage)" }
             : status === "active" ? { c: "var(--gold)" }
             : { c: "var(--terra-2)" };
  return (
    <div style={{
      display: "grid", gridTemplateColumns: "auto 1fr auto auto", gap: 14, alignItems: "center",
      padding: "11px 12px", border: "1px solid var(--line)", borderRadius: 8,
      marginBottom: 6, background: "var(--paper)",
    }}>
      <Avatar name={buyer} size={22}/>
      <div style={{ minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span className="mono" style={{ fontSize: 11.5, fontWeight: 600 }}>{buyer}</span>
          <span style={{ fontSize: 11, color: "var(--ink-2)" }}>· {item}</span>
        </div>
        {note && <div style={{ fontSize: 11, color: "var(--mute)", marginTop: 2, lineHeight: 1.4 }}>{note}</div>}
      </div>
      <span className="mono tnum" style={{ fontSize: 12, fontWeight: 600 }}>{amt}</span>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {rating && <span style={{ fontSize: 10.5, color: "var(--gold)" }}>{"★".repeat(rating)}{"☆".repeat(5 - rating)}</span>}
        <span className="chip" style={{ background: "color-mix(in oklab, " + sCfg.c + " 14%, var(--paper))", color: sCfg.c, borderColor: "color-mix(in oklab, " + sCfg.c + " 30%, var(--line))", fontSize: 10 }}>{status}</span>
      </div>
    </div>
  );
};

window.ProfileV4 = ProfileV4;
window.Stat = Stat;
window.DealRow = DealRow;
