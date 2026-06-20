import theme from "../../styles/theme";
import { delayStyle, fmt } from "../../utils/helpers";
import Btn from "../../components/common/Btn";

const G = theme;

export default function CartPage({ cart, onUpdate, onRemove, onCheckout }) {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = total > 300 ? 0 : 15;

  if (cart.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "120px 24px" }}>
        <div style={{ fontSize: 64, marginBottom: 20 }}>🛒</div>
        <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, marginBottom: 10 }}>Your cart is empty</div>
        <div style={{ color: G.muted }}>Add some items from the shop to get started.</div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "40px 24px" }}>
      <h1 className="fade-up" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: 38, marginBottom: 32 }}>
        Shopping Cart
      </h1>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 32, alignItems: "start" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {cart.map((item, i) => (
            <div
              key={item.id}
              className="fade-up"
              style={{
                ...delayStyle(i),
                background: G.card,
                border: `1px solid ${G.border}`,
                borderRadius: 8,
                padding: 20,
                display: "flex",
                gap: 20,
                alignItems: "center",
              }}
            >
              <div style={{ width: 72, height: 72, background: G.surface, borderRadius: 6, display: "grid", placeItems: "center", fontSize: 36, flexShrink: 0 }}>
                {item.image}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 18, marginBottom: 4 }}>{item.name}</div>
                <div style={{ color: G.muted, fontSize: 13 }}>{item.category}</div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <button
                  onClick={() => onUpdate(item.id, item.qty - 1)}
                  style={{ background: G.surface, border: `1px solid ${G.border}`, color: G.text, width: 32, height: 32, borderRadius: 4, cursor: "pointer", fontSize: 16 }}
                >
                  −
                </button>
                <span style={{ minWidth: 24, textAlign: "center" }}>{item.qty}</span>
                <button
                  onClick={() => onUpdate(item.id, item.qty + 1)}
                  style={{ background: G.surface, border: `1px solid ${G.border}`, color: G.text, width: 32, height: 32, borderRadius: 4, cursor: "pointer", fontSize: 16 }}
                >
                  +
                </button>
              </div>
              <div style={{ minWidth: 80, textAlign: "right" }}>
                <div style={{ color: G.accent, fontWeight: 600 }}>{fmt(item.price * item.qty)}</div>
                <div style={{ color: G.muted, fontSize: 12 }}>{fmt(item.price)} each</div>
              </div>
              <button onClick={() => onRemove(item.id)} style={{ background: "none", border: "none", color: G.muted, cursor: "pointer", fontSize: 18, padding: 4 }}>
                ×
              </button>
            </div>
          ))}
        </div>

        <div className="fade-up" style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 8, padding: 28, position: "sticky", top: 80 }}>
          <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, marginBottom: 24 }}>Order Summary</h3>
          {cart.map((i) => (
            <div key={i.id} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: G.muted, marginBottom: 10 }}>
              <span>{i.name} × {i.qty}</span>
              <span>{fmt(i.price * i.qty)}</span>
            </div>
          ))}
          <div style={{ borderTop: `1px solid ${G.border}`, margin: "16px 0", paddingTop: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, color: G.muted, marginBottom: 8 }}>
              <span>Subtotal</span>
              <span>{fmt(total)}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, color: G.muted, marginBottom: 8 }}>
              <span>Shipping</span>
              <span style={{ color: shipping === 0 ? G.success : G.text }}>{shipping === 0 ? "Free" : fmt(shipping)}</span>
            </div>
            {shipping > 0 && (
              <div style={{ fontSize: 11, color: G.warn, marginBottom: 8 }}>
                Add {fmt(300 - total)} more for free shipping
              </div>
            )}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, fontWeight: 600, marginBottom: 24 }}>
            <span>Total</span>
            <span style={{ color: G.accent }}>{fmt(total + shipping)}</span>
          </div>
          <Btn onClick={onCheckout} style={{ width: "100%" }}>
            Proceed to Checkout
          </Btn>
        </div>
      </div>
    </div>
  );
}
