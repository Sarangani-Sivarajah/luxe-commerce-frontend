import { useState } from "react";
import theme from "../../styles/theme";
import Badge from "../common/Badge";

const G = theme;

export default function Navbar({ user, cartCount, page, setPage, onLogout }) {
  const [open, setOpen] = useState(false);

  const navItems = [
    { label: "Shop", key: "shop" },
    { label: "Orders", key: "orders" },
  ];

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        background: `${G.bg}EE`,
        backdropFilter: "blur(12px)",
        borderBottom: `1px solid ${G.border}`,
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 24px",
          height: 64,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div
          onClick={() => setPage("shop")}
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 24,
            fontWeight: 600,
            color: G.accent,
            letterSpacing: ".1em",
            cursor: "pointer",
          }}
        >
          LUXE
        </div>

        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
          {navItems.map((n) => (
            <button
              key={n.key}
              onClick={() => setPage(n.key)}
              style={{
                background: "none",
                border: "none",
                color: page === n.key ? G.accent : G.muted,
                cursor: "pointer",
                fontSize: 14,
                padding: "8px 14px",
                fontWeight: page === n.key ? 500 : 400,
              }}
            >
              {n.label}
            </button>
          ))}

          <button
            onClick={() => setPage("cart")}
            style={{
              background: "none",
              border: `1px solid ${G.border}`,
              borderRadius: 4,
              color: G.text,
              cursor: "pointer",
              padding: "8px 16px",
              fontSize: 14,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            🛒 {cartCount > 0 && <Badge color={G.accent}>{cartCount}</Badge>}
          </button>

          <div style={{ position: "relative" }}>
            <button
              onClick={() => setOpen((o) => !o)}
              style={{
                background: G.card,
                border: `1px solid ${G.border}`,
                borderRadius: 4,
                color: G.text,
                cursor: "pointer",
                padding: "8px 14px",
                fontSize: 14,
              }}
            >
              {user.name?.split(" ")[0] ?? "Account"} ▾
            </button>

            {open && (
              <div
                className="fade-in"
                style={{
                  position: "absolute",
                  right: 0,
                  top: "110%",
                  background: G.card,
                  border: `1px solid ${G.border}`,
                  borderRadius: 6,
                  minWidth: 160,
                  overflow: "hidden",
                  zIndex: 10,
                }}
              >
                <div style={{ padding: "10px 16px", fontSize: 12, color: G.muted, borderBottom: `1px solid ${G.border}` }}>
                  {user.email}
                </div>
                <button
                  onClick={() => {
                    setOpen(false);
                    onLogout();
                  }}
                  style={{
                    width: "100%",
                    background: "none",
                    border: "none",
                    color: G.danger,
                    cursor: "pointer",
                    padding: "12px 16px",
                    fontSize: 14,
                    textAlign: "left",
                  }}
                >
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
