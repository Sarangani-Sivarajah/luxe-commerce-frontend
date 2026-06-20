// ─── Formatters ───────────────────────────────────────────────────────────────
export const fmt = (n) => `$${Number(n).toFixed(2)}`;

export const delayStyle = (index, stepMs = 60) => ({ animationDelay: `${index * stepMs}ms` });

// ─── Validation Engine ────────────────────────────────────────────────────────
// Each rule is a factory that returns a validator function: (value) => errorString | ""
export const V = {
  required: (label = "This field") => (v) =>
    !String(v).trim() ? `${label} is required.` : "",

  email: () => (v) =>
    !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "Enter a valid email address." : "",

  minLen: (n, label = "This field") => (v) =>
    v.length < n ? `${label} must be at least ${n} characters.` : "",

  name: () => (v) =>
    !/^[a-zA-Z\s''-]{2,}$/.test(v.trim()) ? "Enter a valid name (letters only, 2+ chars)." : "",

  phone: () => (v) =>
    v && !/^\+?[\d\s\-()\\.]{7,15}$/.test(v.trim()) ? "Enter a valid phone number." : "",

  cardNumber: () => (v) =>
    v.replace(/\s/g, "").length !== 16 ? "Card number must be 16 digits." : "",

  cardExpiry: () => (v) => {
    if (!/^\d{2}\/\d{2}$/.test(v)) return "Use MM/YY format.";
    const [mm, yy] = v.split("/").map(Number);
    if (mm < 1 || mm > 12) return "Invalid month.";
    const now = new Date();
    const fy = 2000 + yy;
    if (fy < now.getFullYear() || (fy === now.getFullYear() && mm < now.getMonth() + 1)) {
      return "Card has expired.";
    }
    return "";
  },

  cvv: () => (v) =>
    !/^\d{3,4}$/.test(v) ? "CVV must be 3 or 4 digits." : "",

  zip: () => (v) =>
    !/^\d{4,10}$/.test(v.replace(/\s/g, "")) ? "Enter a valid ZIP / postal code." : "",

  match: (other, label = "Fields") => (v) =>
    v !== other ? `${label} do not match.` : "",
};

// Runs a value through an ordered list of validator functions, returns first error found
export function validate(value, rules) {
  for (const rule of rules) {
    const err = rule(value);
    if (err) return err;
  }
  return "";
}

// ─── Input formatters (used while typing) ────────────────────────────────────
export const formatCardNumber = (v) =>
  v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();

export const formatExpiry = (v) => {
  const digits = v.replace(/\D/g, "").slice(0, 4);
  return digits.length > 2 ? digits.slice(0, 2) + "/" + digits.slice(2) : digits;
};

export const formatCvv = (v) => v.replace(/\D/g, "").slice(0, 4);
