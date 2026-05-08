// Shared Inbox shell — left sidebar + topnav. Used by all inbox surfaces.

const InboxShell = ({ children, active = "now", searchValue = "label:now type:review", flush }) => (
  <div className="cairn-app" style={{ width: 1440, height: 1000, background: "var(--bg)", display: "grid", gridTemplateColumns: "240px 1fr", fontFamily: "var(--font-body)" }}>
    {/* Sidebar */}
    <aside style={{ borderRight: "1px solid var(--line)", display: "flex", flexDirection: "column", background: "var(--bg)" }}>
      <div style={{ padding: "18px 16px", borderBottom: "1px solid var(--line)" }}>
        <Logo size={20} />
      </div>
      <div style={{ padding: "10px 12px" }}>
        <button style={{
          width: "100%", padding: "9px 12px", borderRadius: 10,
          background: "var(--ink)", color: "var(--bg)",
          display: "flex", alignItems: "center", gap: 8,
          fontSize: 13, fontWeight: 600,
        }}>
          <I name="plus" size={13} sw={2.2} /> New<span style={{ flex: 1, textAlign: "left", marginLeft: 0 }}/>
          <Kbd>c</Kbd>
        </button>
      </div>
      <SidebarHeader>Inbox</SidebarHeader>
      <InboxNav active={active} />
      <SidebarHeader>By type</SidebarHeader>
      <FilterRow icon="audit"  color="var(--terra)" label="Reviews" n={3} active />
      <FilterRow icon="x"      color="var(--terra-2)" label="CI failures" n={1} />
      <FilterRow icon="shield" color="var(--ink)"  label="Governance" n={2} />
      <FilterRow icon="users"  color="var(--sky)"  label="Mentions" n={4} />
      <FilterRow icon="check"  color="var(--sage)" label="Tasks" n={5} />
      <FilterRow icon="flag"   color="var(--gold)" label="Incidents" n={1} />
      <FilterRow icon="scale"  color="var(--plum)" label="Disputes" n={1} />
      <FilterRow icon="map"    color="var(--sage)" label="Trails" n={3} />
      <SidebarHeader>Boards</SidebarHeader>
      <FilterRow icon="repo" label="@meadow-collective" n={8} />
      <FilterRow icon="repo" label="shoreline/drift" n={4} />
      <FilterRow icon="repo" label="cairn/atlas" n={2} />

      <div style={{ marginTop: "auto", padding: "12px 16px", borderTop: "1px solid var(--line)",
        display: "flex", alignItems: "center", gap: 10 }}>
        <Avatar name="Mira Okafor" size={28} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="display" style={{ fontSize: 12, fontWeight: 600 }}>Mira Okafor</div>
          <div className="mono" style={{ fontSize: 10, color: "var(--mute)" }}>@mira · DND off</div>
        </div>
        <I name="moon" size={13} style={{ color: "var(--mute)" }} />
      </div>
    </aside>

    {/* Main column */}
    <section style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
      <header style={{
        padding: "12px 24px", borderBottom: "1px solid var(--line)",
        display: "flex", alignItems: "center", gap: 14, background: "var(--bg)",
      }}>
        <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 10,
          padding: "8px 14px", borderRadius: 10, border: "1px solid var(--line)", background: "var(--paper)" }}>
          <I name="search" size={14} style={{ color: "var(--mute)" }} />
          <code className="mono" style={{ fontSize: 12, color: "var(--ink-2)", flex: 1 }}>{searchValue}</code>
          <Kbd>/</Kbd>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <ActionBtn><I name="layers" size={11}/> Sort</ActionBtn>
          <ActionBtn><I name="filter" size={11}/> Filters · 2</ActionBtn>
          <ActionBtn primary><I name="sparkles" size={11}/> Focus mode <Kbd dim>⇧F</Kbd></ActionBtn>
        </div>
      </header>
      {children}
    </section>
  </div>
);

window.InboxShell = InboxShell;
