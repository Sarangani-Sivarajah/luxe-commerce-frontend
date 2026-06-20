import theme from "../../styles/theme";

const G = theme;

export default function Badge({ children, color = G.accent }) {
  return (
    <span
      style={{
        background: `${color}22`,
        color,
        border: `1px solid ${color}44`,
        borderRadius: 3,
        padding: "2px 8px",
        fontSize: 11,
        fontWeight: 500,
        letterSpacing: ".05em",
      }}
    >
      {children}
    </span>
  );
}
