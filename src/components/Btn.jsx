import React from "react";

export function Btn({ children, variant = "primary", onClick, type = "button", icon: Icon, style = {}, disabled, full }) {
  const base = {
    display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8,
    padding: "13px 22px", borderRadius: 999, fontWeight: 600, fontSize: 14.5,
    cursor: disabled ? "not-allowed" : "pointer", border: "1px solid transparent",
    width: full ? "100%" : "auto", opacity: disabled ? 0.55 : 1,
    fontFamily: "'Inter', sans-serif",
  };
  const variants = {
    primary: { background: "linear-gradient(135deg, var(--vital), var(--vital-2))", color: "#fff", boxShadow: "0 8px 24px rgba(255,52,89,0.28)" },
    outline: { background: "transparent", color: "var(--text-primary)", borderColor: "var(--border-strong)" },
    ghost: { background: "var(--surface)", color: "var(--text-primary)", borderColor: "var(--border)" },
    bio: { background: "var(--bio)", color: "#02110c" },
    danger: { background: "var(--vital-soft)", color: "var(--vital)", borderColor: "var(--vital)" },
  };
  return (
    <button type={type} disabled={disabled} onClick={onClick} className="lf-btn" style={{ ...base, ...variants[variant], ...style }}>
      {Icon && <Icon size={16} />}
      {children}
    </button>
  );
}
