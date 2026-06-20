import theme from "../../styles/theme";

const G = theme;

export default function PasswordStrength({ password }) {
  if (!password) return null;

  const checks = [
    { label: "8+ chars", ok: password.length >= 8 },
    { label: "Uppercase", ok: /[A-Z]/.test(password) },
    { label: "Number", ok: /\d/.test(password) },
    { label: "Symbol", ok: /[^a-zA-Z0-9]/.test(password) },
  ];
  const score = checks.filter((c) => c.ok).length;
  const colors = ["", G.danger, G.warn, G.accent, G.success];
  const labels = ["", "Weak", "Fair", "Good", "Strong"];

  return (
    <div style={{ marginBottom: 18, marginTop: -10 }}>
      <div style={{ display: "flex", gap: 4, marginBottom: 7 }}>
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            style={{
              flex: 1,
              height: 3,
              borderRadius: 2,
              background: i <= score ? colors[score] : G.border,
              transition: "background .3s",
            }}
          />
        ))}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {checks.map((c) => (
            <span key={c.label} style={{ fontSize: 10, color: c.ok ? G.success : G.muted }}>
              {c.ok ? "✓" : "○"} {c.label}
            </span>
          ))}
        </div>
        {score > 0 && <span style={{ fontSize: 11, color: colors[score], fontWeight: 500 }}>{labels[score]}</span>}
      </div>
    </div>
  );
}
