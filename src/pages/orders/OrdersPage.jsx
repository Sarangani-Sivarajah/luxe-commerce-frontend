import { useState } from "react";
import theme from "../../styles/theme";
import { delayStyle, fmt } from "../../utils/helpers";
import Badge from "../../components/common/Badge";

const G = theme;

export default function OrdersPage({ orders }) {
  const [selected, setSelected] = useState(null);
  const STATUS_COLOR = { Delivered: G.success, Processing: G.accent, Shipped: "#8888FF", Cancelled: G.danger };
  const STEPS = ["Order Placed", "Processing", "Shipped", "Delivered"];

  if (orders.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "120px 24px" }}>
        <div style={{ fontSize: 64, marginBottom: 20 }}>📦</div>
        <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, marginBottom: 10 }}>No orders yet</div>
        <div style={{ color: G.muted }}>Your completed orders will appear here.</div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "40px 24px" }}>
      <h1 className="fade-up" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: 38, marginBottom: 32 }}>
        Your Orders
      </h1>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {orders.map((o, i) => (
          <div key={o.id} className="fade-up" style={{ ...delayStyle(i), background: G.card, border: `1px solid ${G.border}`, borderRadius: 8, overflow: "hidden" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "18px 24px",
                cursor: "pointer",
                borderBottom: selected === o.id ? `1px solid ${G.border}` : "none",
              }}
              onClick={() => setSelected(selected === o.id ? null : o.id)}
            >
              <div>
                <div style={{ fontSize: 12, color: G.muted, letterSpacing: ".08em", marginBottom: 4 }}>ORDER #{o.id}</div>
                <div style={{ fontSize: 15 }}>{o.date}</div>
              </div>
              <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
                <Badge color={STATUS_COLOR[o.status] || G.muted}>{o.status}</Badge>
                <div style={{ fontWeight: 600, color: G.accent }}>{fmt(o.total)}</div>
                <div style={{ color: G.muted, transition: "transform .2s", transform: selected === o.id ? "rotate(180deg)" : "none" }}>▾</div>
              </div>
            </div>

            {selected === o.id && (
              <div className="fade-in" style={{ padding: "20px 24px" }}>
                <div style={{ display: "flex", gap: 0, marginBottom: 24, overflowX: "auto" }}>
                  {STEPS.map((s, idx) => {
                    const currentIdx = o.status === "Cancelled" ? 0 : STEPS.indexOf(o.status === "Order Placed" ? "Order Placed" : o.status);
                    const done = idx <= currentIdx;
                    return (
                      <div key={s} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 8, minWidth: 80 }}>
                        <div
                          style={{
                            width: 28,
                            height: 28,
                            borderRadius: "50%",
                            background: done ? G.accent : G.surface,
                            border: `2px solid ${done ? G.accent : G.border}`,
                            display: "grid",
                            placeItems: "center",
                            fontSize: 12,
                            color: done ? G.bg : G.muted,
                            zIndex: 1,
                          }}
                        >
                          {done ? "✓" : idx + 1}
                        </div>
                        <div style={{ fontSize: 11, color: done ? G.text : G.muted, textAlign: "center" }}>{s}</div>
                      </div>
                    );
                  })}
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {o.items.map((it) => (
                    <div key={it.id} style={{ display: "flex", gap: 14, alignItems: "center", background: G.surface, borderRadius: 6, padding: 14 }}>
                      <div style={{ fontSize: 28 }}>{it.image}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 15 }}>{it.name}</div>
                        <div style={{ fontSize: 12, color: G.muted }}>Qty: {it.qty}</div>
                      </div>
                      <div style={{ color: G.accent, fontWeight: 600 }}>{fmt(it.price * it.qty)}</div>
                    </div>
                  ))}
                </div>

                <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 16 }}>
                  <div style={{ fontSize: 15 }}>
                    Total: <span style={{ color: G.accent, fontWeight: 700 }}>{fmt(o.total)}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
