import React, { useState, useEffect, useRef } from "react";
import { useCountUp } from "../hooks/useCountUp";

export function StatCounter({ icon: Icon, target, label }) {
  const ref = useRef(null);
  const [active, setActive] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setActive(true); obs.disconnect(); }
    }, { threshold: 0.4 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  const val = useCountUp(target, active);
  return (
    <div ref={ref} className="lf-glass lf-card-hover" style={{ borderRadius: 20, padding: "28px 20px", textAlign: "center" }}>
      <Icon size={26} color="var(--vital)" style={{ marginBottom: 10 }} />
      <div className="lf-display lf-mono" style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 700 }}>
        {val.toLocaleString()}
        <span style={{ color: "var(--bio)" }}>+</span>
      </div>
      <div style={{ color: "var(--text-secondary)", fontSize: 13, marginTop: 6, letterSpacing: "0.03em", textTransform: "uppercase" }}>{label}</div>
    </div>
  );
}
