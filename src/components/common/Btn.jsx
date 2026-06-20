import theme from "../../styles/theme";

const G = theme;

export default function Btn({ children, onClick, variant = "primary", style = {}, disabled = false }) {
  const base = {
    padding: "12px 28px",
    borderRadius: 4,
    border: "none",
    cursor: disabled ? "not-allowed" : "pointer",
    fontFamily: "'DM Sans', sans-serif",
    fontWeight: 500,
    fontSize: 14,
    letterSpacing: ".04em",
    transition: "all .2s",
    opacity: disabled ? 0.5 : 1,
    ...style,
  };

  const variants = {
    primary: { background: G.accent, color: G.bg },
    ghost: { background: "transparent", color: G.accent, border: `1px solid ${G.accent}` },
    danger: { background: G.danger, color: "#fff" },
    dark: { background: G.card, color: G.text, border: `1px solid ${G.border}` },
  };

  return (
    <button onClick={onClick} disabled={disabled} style={{ ...base, ...variants[variant] }}>
      {children}
    </button>
  );
}
