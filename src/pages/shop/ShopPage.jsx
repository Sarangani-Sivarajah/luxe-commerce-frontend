import { useState } from "react";
import theme from "../../styles/theme";
import { delayStyle } from "../../utils/helpers";
import { PRODUCTS } from "../../data/products";
import { CATEGORIES } from "../../data/categories";
import Btn from "../../components/common/Btn";
import Badge from "../../components/common/Badge";

const G = theme;

export default function ShopPage({ onAddToCart, cart }) {
  const [cat, setCat] = useState("All");
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState(null);

  const filtered = PRODUCTS.filter(
    (p) => (cat === "All" || p.category === cat) && p.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdd = (p) => {
    onAddToCart(p);
    setToast(p.name);
    setTimeout(() => setToast(null), 2200);
  };

  const inCart = (id) => cart.find((c) => c.id === id);

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 24px" }}>
      {toast && (
        <div
          className="fade-up"
          style={{
            position: "fixed",
            bottom: 32,
            right: 32,
            background: G.success,
            color: "#fff",
            padding: "14px 24px",
            borderRadius: 6,
            zIndex: 999,
            fontSize: 14,
            boxShadow: "0 8px 32px #0008",
          }}
        >
          ✓ {toast} added to cart
        </div>
      )}

      <div className="fade-up" style={{ marginBottom: 40 }}>
        <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: 42, marginBottom: 8 }}>
          Curated Collection
        </h1>
        <p style={{ color: G.muted, fontSize: 15 }}>Premium goods, thoughtfully selected.</p>
      </div>

      <div style={{ display: "flex", gap: 16, marginBottom: 28, flexWrap: "wrap", alignItems: "center" }}>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products…"
          style={{
            flex: 1,
            minWidth: 200,
            padding: "11px 16px",
            background: G.card,
            border: `1px solid ${G.border}`,
            borderRadius: 4,
            color: G.text,
            fontSize: 14,
            outline: "none",
          }}
        />
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              style={{
                padding: "9px 16px",
                borderRadius: 4,
                border: `1px solid ${cat === c ? G.accent : G.border}`,
                background: cat === c ? `${G.accent}18` : "transparent",
                color: cat === c ? G.accent : G.muted,
                cursor: "pointer",
                fontSize: 13,
              }}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: 24 }}>
        {filtered.map((p, i) => (
          <div
            key={p.id}
            className="fade-up"
            style={{ ...delayStyle(i), background: G.card, border: `1px solid ${G.border}`, borderRadius: 8, overflow: "hidden" }}
          >
            <div style={{ background: G.surface, height: 180, display: "grid", placeItems: "center", fontSize: 72, position: "relative" }}>
              {p.image}
              {p.tag && (
                <div style={{ position: "absolute", top: 12, left: 12 }}>
                  <Badge>{p.tag}</Badge>
                </div>
              )}
            </div>
            <div style={{ padding: 20 }}>
              <div style={{ fontSize: 11, color: G.muted, letterSpacing: ".1em", textTransform: "uppercase", marginBottom: 6 }}>
                {p.category}
              </div>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 19, fontWeight: 500, marginBottom: 8 }}>
                {p.name}
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <div style={{ fontSize: 20, fontWeight: 600, color: G.accent }}>${p.price}</div>
                <div style={{ fontSize: 12, color: G.muted }}>★ {p.rating} ({p.reviews})</div>
              </div>
              <Btn onClick={() => handleAdd(p)} variant={inCart(p.id) ? "ghost" : "primary"} style={{ width: "100%", padding: "10px" }}>
                {inCart(p.id) ? "✓ In Cart" : "Add to Cart"}
              </Btn>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: "center", padding: 80, color: G.muted }}>No products found for "{search}".</div>
      )}
    </div>
  );
}
