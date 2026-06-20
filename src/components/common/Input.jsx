import theme from "../../styles/theme";

const G = theme;

/**
 * Field — a labeled input (or select, via `as="select"`) with built-in
 * validation states: neutral / success (green check) / error (red text + icon).
 *
 * Validation only displays once `touched` is true, so errors don't appear
 * before the user has had a chance to interact with the field.
 */
export default function Input({
  label,
  type = "text",
  value,
  onChange,
  onBlur,
  placeholder,
  error,
  touched,
  hint,
  inputMode,
  as: As = "input",
  children,
}) {
  const hasError = touched && !!error;
  const isValid = touched && !error && String(value).trim();
  const borderColor = hasError ? G.danger : isValid ? G.success : G.border;

  return (
    <div style={{ marginBottom: 20 }}>
      {label && (
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 7 }}>
          <label
            style={{
              fontSize: 11,
              letterSpacing: ".1em",
              textTransform: "uppercase",
              fontWeight: 500,
              color: hasError ? G.danger : G.muted,
            }}
          >
            {label}
          </label>
          {hint && <span style={{ fontSize: 11, color: G.muted }}>{hint}</span>}
        </div>
      )}

      <div style={{ position: "relative" }}>
        {As === "select" ? (
          <select
            value={value}
            onChange={onChange}
            onBlur={onBlur}
            style={{
              width: "100%",
              padding: "13px 40px 13px 16px",
              background: G.surface,
              border: `1px solid ${borderColor}`,
              borderRadius: 4,
              color: value ? G.text : G.muted,
              fontSize: 15,
              appearance: "none",
            }}
          >
            {children}
          </select>
        ) : (
          <input
            type={type}
            value={value}
            onChange={onChange}
            onBlur={onBlur}
            placeholder={placeholder}
            inputMode={inputMode}
            style={{
              width: "100%",
              padding: "13px 40px 13px 16px",
              background: G.surface,
              border: `1px solid ${borderColor}`,
              borderRadius: 4,
              color: G.text,
              fontSize: 15,
              transition: "border .2s, box-shadow .2s",
            }}
          />
        )}

        {isValid && (
          <span style={{ position: "absolute", right: 13, top: "50%", transform: "translateY(-50%)", color: G.success, pointerEvents: "none" }}>
            ✓
          </span>
        )}
        {hasError && (
          <span style={{ position: "absolute", right: 13, top: "50%", transform: "translateY(-50%)", color: G.danger, fontWeight: 700, pointerEvents: "none" }}>
            !
          </span>
        )}
      </div>

      {hasError && (
        <p className="fade-in" style={{ color: G.danger, fontSize: 12, marginTop: 5 }}>
          ⚠ {error}
        </p>
      )}
    </div>
  );
}
