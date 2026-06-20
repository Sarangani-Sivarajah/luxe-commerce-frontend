import { useState } from "react";
import theme from "../../styles/theme";
import { V, validate } from "../../utils/helpers";
import AuthShell from "../../components/layout/AuthShell";
import Input from "../../components/common/Input";
import Btn from "../../components/common/Btn";
import GlobalError from "../../components/common/GlobalError";

const G = theme;

export default function LoginPage({ onLogin, onGoSignup }) {
  const [fields, setFields] = useState({ email: "", password: "" });
  const [touched, setTouched] = useState({});
  const [globalErr, setGlobalErr] = useState("");
  const [loading, setLoading] = useState(false);

  const rules = {
    email: [V.required("Email"), V.email()],
    password: [V.required("Password"), V.minLen(6, "Password")],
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

    const hasErrors = Object.keys(rules).some((k) => getError(k));
    if (hasErrors) {
      setGlobalErr("Please fix the errors below before continuing.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (fields.email !== "demo@luxe.com" || fields.password !== "password") {
        setGlobalErr("Invalid email or password. Try demo@luxe.com / password");
        return;
      }
      onLogin({ email: fields.email, name: "Demo User" });
    }, 900);
  };

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to your account to continue."
      footer={
        <>
          Don't have an account?{" "}
          <span onClick={onGoSignup} style={{ color: G.accent, cursor: "pointer" }}>
            Create one →
          </span>
        </>
      }
    >
      <GlobalError message={globalErr} />

      <Input
        label="Email Address"
        type="email"
        value={fields.email}
        onChange={set("email")}
        onBlur={() => touch("email")}
        placeholder="you@example.com"
        error={getError("email")}
        touched={touched.email}
        hint="demo@luxe.com"
      />

      <Input
        label="Password"
        type="password"
        value={fields.password}
        onChange={set("password")}
        onBlur={() => touch("password")}
        placeholder="••••••••"
        error={getError("password")}
        touched={touched.password}
        hint="Try: password"
      />

      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 26, marginTop: -6 }}>
        <span style={{ color: G.accent, fontSize: 13, cursor: "pointer" }}>Forgot password?</span>
      </div>

      <Btn onClick={handleSubmit} disabled={loading} style={{ width: "100%", padding: 14, fontSize: 15 }}>
        {loading ? "Signing in…" : "Sign In"}
      </Btn>

      <div style={{ marginTop: 20, padding: "14px 16px", background: G.surface, borderRadius: 6, border: `1px solid ${G.border}` }}>
        <div style={{ fontSize: 11, color: G.muted, letterSpacing: ".08em", textTransform: "uppercase", marginBottom: 6 }}>
          Demo Credentials
        </div>
        <div style={{ fontSize: 13, color: G.text }}>
          Email: <span style={{ color: G.accent }}>demo@luxe.com</span>
        </div>
        <div style={{ fontSize: 13, color: G.text }}>
          Password: <span style={{ color: G.accent }}>password</span>
        </div>
      </div>
    </AuthShell>
  );
}
