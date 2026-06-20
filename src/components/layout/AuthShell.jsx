import theme from "../../styles/theme";

const G = theme;

export default function AuthShell({ children, title, subtitle, footer }) {
  return (
    <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: G.bg, padding: 24 }}>
      <div className="fade-up" style={{ width: "100%", maxWidth: 460 }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 34,
              fontWeight: 600,
              color: G.accent,
              letterSpacing: ".1em",
            }}
          >
            LUXE
          </div>
          <div style={{ color: G.muted, fontSize: 11, letterSpacing: ".22em", textTransform: "uppercase", marginTop: 4 }}>
            Premium Commerce
          </div>
        </div>

        <div style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 10, padding: "40px 44px" }}>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: 28, marginBottom: 6 }}>
            {title}
          </h2>
          <p style={{ color: G.muted, fontSize: 14, marginBottom: 32 }}>{subtitle}</p>
          {children}
        </div>

        <div style={{ textAlign: "center", marginTop: 22, color: G.muted, fontSize: 14 }}>{footer}</div>
      </div>
    </div>
  );
}
