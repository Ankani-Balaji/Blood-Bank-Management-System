import React from "react";
import { Reveal } from "./Reveal";
import { Badge } from "./Badge";

export function PageBanner({ eyebrow, title, sub }) {
  return (
    <section style={{ position: "relative", padding: "70px 20px 60px", textAlign: "center", overflow: "hidden", borderBottom: "1px solid var(--border)" }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 60% 100% at 50% 0%, var(--vital-soft), transparent 70%)", pointerEvents: "none" }} />
      <Reveal style={{ position: "relative", maxWidth: 680, margin: "0 auto" }}>
        {eyebrow && <Badge tone="vital">{eyebrow}</Badge>}
        <h1 className="lf-display" style={{ fontSize: "clamp(1.9rem, 4vw, 2.8rem)", fontWeight: 700, margin: "18px 0 14px" }}>{title}</h1>
        <p style={{ color: "var(--text-secondary)", fontSize: 16, lineHeight: 1.6 }}>{sub}</p>
      </Reveal>
    </section>
  );
}
