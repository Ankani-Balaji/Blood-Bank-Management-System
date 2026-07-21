import React from "react";
import { Reveal } from "./Reveal";

export function SectionHeader({ eyebrow, title, sub, align = "center" }) {
  return (
    <Reveal style={{ textAlign: align, maxWidth: 640, margin: align === "center" ? "0 auto 3rem" : "0 0 3rem" }}>
      {eyebrow && (
        <div className="lf-mono" style={{ color: "var(--bio)", fontSize: 12.5, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 12 }}>
          {eyebrow}
        </div>
      )}
      <h2 className="lf-display" style={{ fontSize: "clamp(1.7rem, 3.4vw, 2.5rem)", fontWeight: 700, marginBottom: 12 }}>{title}</h2>
      {sub && <p style={{ color: "var(--text-secondary)", fontSize: 15.5, lineHeight: 1.65 }}>{sub}</p>}
    </Reveal>
  );
}
