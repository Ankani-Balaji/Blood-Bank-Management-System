import React from "react";

export function Field({ label, error, children, hint }) {
  return (
    <div>
      <label style={{ display: "block", fontWeight: 600, fontSize: 13.5, marginBottom: 7, color: "var(--text-primary)" }}>{label}</label>
      {children}
      {hint && !error && <small style={{ display: "block", marginTop: 6, color: "var(--text-muted)", fontSize: 12 }}>{hint}</small>}
      {error && <small style={{ display: "block", marginTop: 6, color: "var(--vital)", fontSize: 12 }}>{error}</small>}
    </div>
  );
}

export const inputStyle = (error) => ({
  width: "100%", padding: "12px 14px", borderRadius: 12,
  border: `1px solid ${error ? "var(--vital)" : "var(--border)"}`,
  background: "var(--surface)", color: "var(--text-primary)", fontSize: 14.5,
});
