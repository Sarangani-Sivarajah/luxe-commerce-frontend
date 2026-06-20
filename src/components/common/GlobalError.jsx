import theme from "../../styles/theme";

const G = theme;

export default function GlobalError({ message }) {
  if (!message) return null;

  return (
    <div
      className="fade-in shake"
      style={{
        background: `${G.danger}14`,
        border: `1px solid ${G.danger}44`,
        borderRadius: 6,
        padding: "13px 18px",
        marginBottom: 22,
        display: "flex",
        gap: 10,
        alignItems: "center",
      }}
    >
      <span>⚠️</span>
      <span style={{ color: G.danger, fontSize: 13 }}>{message}</span>
    </div>
  );
}
