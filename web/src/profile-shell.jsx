// Passport-frame shell — used by every profile variant.
// Header strip + body + MRZ. Scoped width so it fits on a 1280-wide artboard.

const Passport = ({ children, kind, docNo, issued, revoked, mrz, width = 1280, height = 1080, accent = "var(--terra)" }) => (
  <div className="cairn-app" style={{
    width, height, background: "var(--bg)",
    display: "flex", flexDirection: "column",
    fontFamily: "var(--font-body)",
    position: "relative",
    overflow: "hidden",
  }}>
    <PassportHeader kind={kind} docNo={docNo} issued={issued} revoked={revoked}/>
    {/* watermark stripe */}
    <div aria-hidden style={{
      position: "absolute", inset: 0, pointerEvents: "none",
      backgroundImage: "repeating-linear-gradient(135deg, color-mix(in oklab, " + accent + " 6%, transparent) 0 1px, transparent 1px 24px)",
      mixBlendMode: "multiply",
    }}/>
    <div style={{ flex: 1, overflow: "hidden", position: "relative", zIndex: 1 }}>
      {children}
    </div>
    {mrz && <MRZBand lines={mrz}/>}
  </div>
);

window.Passport = Passport;
