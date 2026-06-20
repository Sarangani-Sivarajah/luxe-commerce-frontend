import { useState } from "react";
import theme from "../../styles/theme";
import { V, validate, fmt, formatCardNumber, formatExpiry, formatCvv } from "../../utils/helpers";
import { COUNTRIES } from "../../data/categories";
import Btn from "../../components/common/Btn";
import Input from "../../components/common/Input";
import GlobalError from "../../components/common/GlobalError";

const G = theme;

export default function PaymentPage({ cart, onSuccess, onBack }) {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = total > 300 ? 0 : 15;
  const grand = total + shipping;

  const [method, setMethod] = useState("card");
  const [step, setStep] = useState("form"); // form | processing | success
  const [globalErr, setGlobalErr] = useState("");

  const [card, setCard] = useState({ name: "", number: "", expiry: "", cvv: "" });
  const [cardTouched, setCardTouched] = useState({});

  const [addr, setAddr] = useState({ street: "", city: "", state: "", zip: "", country: "" });
  const [addrTouched, setAddrTouched] = useState({});

  const cardRules = {
    name: [V.required("Cardholder name"), V.name()],
    number: [V.required("Card number"), V.cardNumber()],
    expiry: [V.required("Expiry"), V.cardExpiry()],
    cvv: [V.required("CVV"), V.cvv()],
  };
  const addrRules = {
    street: [V.required("Street address")],
    city: [V.required("City")],
    state: [V.required("State / Province")],
    zip: [V.required("ZIP code"), V.zip()],
    country: [V.required("Country")],
  };

  const getCardErr = (f) => validate(card[f], cardRules[f]);
  const getAddrErr = (f) => validate(addr[f], addrRules[f]);
  const touchCard = (f) => setCardTouched((t) => ({ ...t, [f]: true }));
  const touchAddr = (f) => setAddrTouched((t) => ({ ...t, [f]: true }));

  const setCardField = (f) => (e) => {
    let v = e.target.value;
    if (f === "number") v = formatCardNumber(v);
    if (f === "expiry") v = formatExpiry(v);
    if (f === "cvv") v = formatCvv(v);
    setCard((c) => ({ ...c, [f]: v }));
    setGlobalErr("");
  };

  const setAddrField = (f) => (e) => {
    setAddr((a) => ({ ...a, [f]: e.target.value }));
    setGlobalErr("");
  };

  const handlePay = () => {
    setCardTouched({ name: true, number: true, expiry: true, cvv: true });
    setAddrTouched({ street: true, city: true, state: true, zip: true, country: true });

    const cardErrors = method === "card" ? Object.keys(cardRules).some((k) => getCardErr(k)) : false;
    const addrErrors = Object.keys(addrRules).some((k) => getAddrErr(k));

    if (cardErrors || addrErrors) {
      setGlobalErr("Please complete all required fields correctly before paying.");
      return;
    }

    setStep("processing");
    setTimeout(() => {
      setStep("success");
      setTimeout(onSuccess, 2000);
    }, 2200);
  };

  if (step === "processing") {
    return (
      <div style={{ minHeight: "100vh", display: "grid", placeItems: "center" }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 56, marginBottom: 20, animation: "shimmer 1.2s ease infinite" }}>💳</div>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, marginBottom: 10 }}>Processing Payment</div>
          <div style={{ color: G.muted }}>Please wait, do not close this page…</div>
        </div>
      </div>
    );
  }

  if (step === "success") {
    return (
      <div className="fade-in" style={{ minHeight: "100vh", display: "grid", placeItems: "center" }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 72, marginBottom: 20 }}>✅</div>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 36, marginBottom: 10, color: G.success }}>
            Payment Successful!
          </div>
          <div style={{ color: G.muted }}>Redirecting to your orders…</div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "40px 24px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 36 }}>
        <button
          onClick={onBack}
          style={{ background: "none", border: `1px solid ${G.border}`, borderRadius: 4, color: G.muted, cursor: "pointer", padding: "8px 16px", fontSize: 14 }}
        >
          ← Back
        </button>
        <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: 36 }}>Secure Checkout</h1>
      </div>

      <GlobalError message={globalErr} />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 32, alignItems: "start" }}>
        <div>
          {/* Payment Method */}
          <div className="fade-up" style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 8, padding: 28, marginBottom: 20 }}>
            <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, marginBottom: 20 }}>Payment Method</h3>
            <div style={{ display: "flex", gap: 12, marginBottom: 24 }}>
              {[["card", "💳 Card"], ["paypal", "🅿 PayPal"], ["apple", " Apple Pay"]].map(([k, label]) => (
                <button
                  key={k}
                  onClick={() => setMethod(k)}
                  style={{
                    flex: 1,
                    padding: "12px 8px",
                    borderRadius: 6,
                    border: `1px solid ${method === k ? G.accent : G.border}`,
                    background: method === k ? `${G.accent}15` : G.surface,
                    color: method === k ? G.accent : G.muted,
                    cursor: "pointer",
                    fontSize: 13,
                    transition: "all .2s",
                  }}
                >
                  {label}
                </button>
              ))}
            </div>

            {method === "card" && (
              <>
                <Input
                  label="Cardholder Name"
                  value={card.name}
                  onChange={setCardField("name")}
                  onBlur={() => touchCard("name")}
                  placeholder="Jane Doe"
                  error={getCardErr("name")}
                  touched={cardTouched.name}
                />
                <Input
                  label="Card Number"
                  value={card.number}
                  onChange={setCardField("number")}
                  onBlur={() => touchCard("number")}
                  placeholder="1234 5678 9012 3456"
                  error={getCardErr("number")}
                  touched={cardTouched.number}
                  hint={card.number.replace(/\s/g, "").length > 0 ? `${card.number.replace(/\s/g, "").length}/16` : ""}
                  inputMode="numeric"
                />
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                  <Input
                    label="Expiry"
                    value={card.expiry}
                    onChange={setCardField("expiry")}
                    onBlur={() => touchCard("expiry")}
                    placeholder="MM/YY"
                    error={getCardErr("expiry")}
                    touched={cardTouched.expiry}
                    inputMode="numeric"
                  />
                  <Input
                    label="CVV"
                    type="password"
                    value={card.cvv}
                    onChange={setCardField("cvv")}
                    onBlur={() => touchCard("cvv")}
                    placeholder="•••"
                    error={getCardErr("cvv")}
                    touched={cardTouched.cvv}
                    hint="3-4 digits"
                    inputMode="numeric"
                  />
                </div>
              </>
            )}
            {method === "paypal" && (
              <div style={{ textAlign: "center", padding: "30px 0", color: G.muted, background: G.surface, borderRadius: 6 }}>
                You'll be redirected to PayPal to complete your payment securely.
              </div>
            )}
            {method === "apple" && (
              <div style={{ textAlign: "center", padding: "30px 0", color: G.muted, background: G.surface, borderRadius: 6 }}>
                Complete payment using Face ID or Touch ID on your device.
              </div>
            )}
          </div>

          {/* Shipping */}
          <div className="fade-up" style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 8, padding: 28, animationDelay: "60ms" }}>
            <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, marginBottom: 20 }}>Shipping Address</h3>

            <Input
              label="Street Address"
              value={addr.street}
              onChange={setAddrField("street")}
              onBlur={() => touchAddr("street")}
              placeholder="123 Elm Street, Apt 4B"
              error={getAddrErr("street")}
              touched={addrTouched.street}
            />

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <Input
                label="City"
                value={addr.city}
                onChange={setAddrField("city")}
                onBlur={() => touchAddr("city")}
                placeholder="New York"
                error={getAddrErr("city")}
                touched={addrTouched.city}
              />
              <Input
                label="State / Province"
                value={addr.state}
                onChange={setAddrField("state")}
                onBlur={() => touchAddr("state")}
                placeholder="NY"
                error={getAddrErr("state")}
                touched={addrTouched.state}
              />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <Input
                label="ZIP / Postal Code"
                value={addr.zip}
                onChange={setAddrField("zip")}
                onBlur={() => touchAddr("zip")}
                placeholder="10001"
                error={getAddrErr("zip")}
                touched={addrTouched.zip}
                inputMode="numeric"
              />
              <Input
                label="Country"
                as="select"
                value={addr.country}
                onChange={setAddrField("country")}
                onBlur={() => touchAddr("country")}
                error={getAddrErr("country")}
                touched={addrTouched.country}
              >
                <option value="" disabled>Select country…</option>
                {COUNTRIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </Input>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div
          className="fade-up"
          style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 8, padding: 28, position: "sticky", top: 80, height: "fit-content", animationDelay: "90ms" }}
        >
          <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, marginBottom: 20 }}>Order Total</h3>
          {cart.map((i) => (
            <div key={i.id} style={{ display: "flex", gap: 10, marginBottom: 12, alignItems: "center" }}>
              <div style={{ fontSize: 22 }}>{i.image}</div>
              <div style={{ flex: 1, fontSize: 13 }}>
                <div>{i.name}</div>
                <div style={{ color: G.muted }}>×{i.qty}</div>
              </div>
              <div style={{ fontSize: 13, color: G.accent }}>{fmt(i.price * i.qty)}</div>
            </div>
          ))}
          <div style={{ borderTop: `1px solid ${G.border}`, margin: "16px 0", paddingTop: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: G.muted, marginBottom: 8 }}>
              <span>Subtotal</span>
              <span>{fmt(total)}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: G.muted, marginBottom: 8 }}>
              <span>Shipping</span>
              <span style={{ color: shipping === 0 ? G.success : undefined }}>{shipping === 0 ? "Free" : fmt(shipping)}</span>
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 20, fontWeight: 600, marginBottom: 24 }}>
            <span>Total</span>
            <span style={{ color: G.accent }}>{fmt(grand)}</span>
          </div>
          <Btn onClick={handlePay} style={{ width: "100%", padding: 14, fontSize: 15 }}>
            Pay {fmt(grand)}
          </Btn>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginTop: 16, color: G.muted, fontSize: 12 }}>
            🔒 Secured with 256-bit SSL
          </div>
        </div>
      </div>
    </div>
  );
}
