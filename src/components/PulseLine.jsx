import React, { useState, useEffect, useRef } from "react";

export function PulseLine({ height = 90, color = "var(--vital)", animate = true }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(!animate);
  useEffect(() => {
    if (!animate) return;
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold: 0.3 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [animate]);

  return (
    <div ref={ref} style={{ width: "100%", overflow: "hidden" }}>
      <svg viewBox="0 0 1000 120" width="100%" height={height} preserveAspectRatio="none" style={{ display: "block" }}>
        <path
          d="M0,60 L140,60 L165,60 L180,20 L205,100 L230,60 L260,60 L280,60 L300,40 L320,80 L340,60 L400,60 L430,60 L450,15 L475,105 L500,60 L1000,60"
          fill="none"
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{
            strokeDasharray: 1400,
            strokeDashoffset: visible ? 0 : 1400,
            transition: "stroke-dashoffset 2.1s cubic-bezier(.2,.7,.2,1)",
            filter: `drop-shadow(0 0 6px ${color})`,
          }}
        />
      </svg>
    </div>
  );
}
