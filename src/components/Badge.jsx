import React from "react";

export function Badge({ children, tone = "bio" }) {
  const tones = {
    bio: { bg: "var(--bio-soft)", fg: "var(--bio)" },
    vital: { bg: "var(--vital-soft)", fg: "var(--vital)" },
    amber: { bg: "var(--amber-soft)", fg: "var(--amber)" },
    plasma: { bg: "var(--plasma-soft)", fg: "var(--plasma)" },
    muted: { bg: "var(--surface-strong)", fg: "var(--text-secondary)" },
  };
  const t = tones[tone];
  return (
    <span style={{ background: t.bg, color: t.fg, padding: "5px 12px", borderRadius: 999, fontSize: 11.5, fontWeight: 700, letterSpacing: "0.04em", textTransform: "uppercase", display: "inline-flex", alignItems: "center", gap: 6 }}>
      {children}
    </span>
  );
}
