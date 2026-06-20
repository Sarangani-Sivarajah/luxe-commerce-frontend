import { useState } from "react";
import theme from "../../styles/theme";
import { V, validate } from "../../utils/helpers";
import AuthShell from "../../components/layout/AuthShell";
import Input from "../../components/common/Input";
import Btn from "../../components/common/Btn";
import GlobalError from "../../components/common/GlobalError";
import PasswordStrength from "../../components/common/PasswordStrength";

const G = theme;

export default function SignupPage({ onSignup, onGoLogin }) {
  const [fields, setFields] = useState({ name: "", email: "", phone: "", password: "", confirm: "" });
  const [touched, setTouched] = useState({});
  const [globalErr, setGlobalErr] = useState("");
  const [loading, setLoading] = useState(false);
  const [agree, setAgree] = useState(false);
  const [agreeErr, setAgreeErr] = useState("");

  // Rules computed each render so "confirm" can reference the live password value
  const rules = {
    name: [V.required("Full name"), V.name()],
    email: [V.required("Email"), V.email()],
    phone: [V.phone()], // optional — only validates if non-empty
    password: [V.required("Password"), V.minLen(6, "Password")],
    confirm: [V.required("Confirm password"), V.match(fields.password, "Passwords")],
  };

  const getError = (field) => validate(fields[field], rules[field]);
  const touch = (field) => setTouched((t) => ({ ...t, [field]: true }));
  const set = (field) => (e) => {
    setFields((f) => ({ ...f, [field]: e.target.value }));
    setGlobalErr("");
  };

  const handleSubmit = () => {
    const allTouched = Object.fromEntries(Object.keys(fields).map((k) => [k, true]));
    setTouched(allTouched);

    const hasFieldErrors = Object.keys(rules).some((k) => getError(k));
    if (!agree) setAgreeErr("You must agree to the Terms & Privacy Policy.");

    if (hasFieldErrors || !agree) {
      setGlobalErr("Please fix the errors below before continuing.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onSignup({ name: fields.name, email: fields.email });
    }, 900);
  };

  return (
    <AuthShell
      title="Create account"
      subtitle="Join LUXE for curated premium goods."
      footer={
        <>
          Already have an account?{" "}
          <span onClick={onGoLogin} style={{ color: G.accent, cursor: "pointer" }}>
            Sign in →
          </span>
        </>
      }
    >
      <GlobalError message={globalErr} />

      <Input
        label="Full Name"
        value={fields.name}
        onChange={set("name")}
        onBlur={() => touch("name")}
        placeholder="Jane Doe"
        error={getError("name")}
        touched={touched.name}
      />

      <Input
        label="Email Address"
        type="email"
        value={fields.email}
        onChange={set("email")}
        onBlur={() => touch("email")}
        placeholder="you@example.com"
        error={getError("email")}
        touched={touched.email}
      />

      <Input
        label="Phone Number"
        type="tel"
        value={fields.phone}
        onChange={set("phone")}
        onBlur={() => touch("phone")}
        placeholder="+1 555 000 0000"
        error={getError("phone")}
        touched={touched.phone}
        hint="Optional"
        inputMode="tel"
      />

      <Input
        label="Password"
        type="password"
        value={fields.password}
        onChange={set("password")}
        onBlur={() => touch("password")}
        placeholder="Min. 6 characters"
        error={getError("password")}
        touched={touched.password}
      />
      <PasswordStrength password={fields.password} />

      <Input
        label="Confirm Password"
        type="password"
        value={fields.confirm}
        onChange={set("confirm")}
        onBlur={() => touch("confirm")}
        placeholder="Repeat your password"
        error={getError("confirm")}
        touched={touched.confirm}
      />

      <div style={{ marginBottom: 24 }}>
        <label style={{ display: "flex", gap: 10, alignItems: "flex-start", cursor: "pointer" }}>
          <input
            type="checkbox"
            checked={agree}
            onChange={(e) => {
              setAgree(e.target.checked);
              setAgreeErr("");
            }}
            style={{ marginTop: 3, accentColor: G.accent, width: 15, height: 15 }}
          />
          <span style={{ fontSize: 13, color: G.muted, lineHeight: 1.5 }}>
            I agree to the <span style={{ color: G.accent }}>Terms of Service</span> and{" "}
            <span style={{ color: G.accent }}>Privacy Policy</span>
          </span>
        </label>
        {agreeErr && (
          <p className="fade-in" style={{ color: G.danger, fontSize: 12, marginTop: 6 }}>
            ⚠ {agreeErr}
          </p>
        )}
      </div>

      <Btn onClick={handleSubmit} disabled={loading} style={{ width: "100%", padding: 14, fontSize: 15 }}>
        {loading ? "Creating account…" : "Create Account"}
      </Btn>
    </AuthShell>
  );
}
