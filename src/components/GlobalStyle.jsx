import React from "react";

export const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');

    :root {
      --bg: #05070c;
      --bg-elev: #0b0f18;
      --surface: rgba(255,255,255,0.045);
      --surface-strong: rgba(255,255,255,0.075);
      --surface-solid: #10141f;
      --border: rgba(255,255,255,0.09);
      --border-strong: rgba(255,255,255,0.16);
      --text-primary: #eef1f6;
      --text-secondary: #98a2b5;
      --text-muted: #626c80;
      --vital: #ff3459;
      --vital-2: #ff6b81;
      --vital-soft: rgba(255,52,89,0.14);
      --bio: #23f2b2;
      --bio-soft: rgba(35,242,178,0.14);
      --plasma: #8b6bff;
      --plasma-soft: rgba(139,107,255,0.14);
      --amber: #ffb020;
      --amber-soft: rgba(255,176,32,0.14);
      --shadow-glow: 0 0 60px rgba(255,52,89,0.20);
    }
    [data-theme="light"] {
      --bg: #f3f4f8;
      --bg-elev: #ffffff;
      --surface: rgba(10,14,25,0.035);
      --surface-strong: rgba(10,14,25,0.06);
      --surface-solid: #ffffff;
      --border: rgba(10,14,25,0.10);
      --border-strong: rgba(10,14,25,0.18);
      --text-primary: #10131b;
      --text-secondary: #4c5568;
      --text-muted: #8791a3;
      --vital: #e11d48;
      --vital-2: #be123c;
      --vital-soft: rgba(225,29,72,0.10);
      --bio: #0d9488;
      --bio-soft: rgba(13,148,136,0.10);
      --plasma: #7c3aed;
      --plasma-soft: rgba(124,58,237,0.10);
      --amber: #b45309;
      --amber-soft: rgba(180,83,9,0.10);
      --shadow-glow: 0 0 60px rgba(225,29,72,0.12);
    }

    * { box-sizing: border-box; }
    html, body { background: var(--bg); }
    .lf-root {
      background: var(--bg);
      color: var(--text-primary);
      font-family: 'Inter', system-ui, sans-serif;
      min-height: 100vh;
      transition: background 0.4s ease, color 0.4s ease;
    }
    .lf-display { font-family: 'Space Grotesk', 'Inter', sans-serif; letter-spacing: -0.01em; }
    .lf-mono { font-family: 'JetBrains Mono', monospace; }

    .lf-bg-grid {
      position: fixed; inset: 0; pointer-events: none; z-index: 0;
      background-image:
        linear-gradient(var(--border) 1px, transparent 1px),
        linear-gradient(90deg, var(--border) 1px, transparent 1px);
      background-size: 64px 64px;
      opacity: 0.35;
      mask-image: radial-gradient(ellipse 80% 60% at 50% 0%, black 40%, transparent 90%);
    }

    .lf-glass {
      background: var(--surface);
      border: 1px solid var(--border);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
    }

    .lf-reveal { opacity: 0; transform: translateY(24px); transition: opacity 0.7s cubic-bezier(.2,.7,.2,1), transform 0.7s cubic-bezier(.2,.7,.2,1); }
    .lf-reveal.lf-visible { opacity: 1; transform: translateY(0); }

    @keyframes lf-pulse-line {
      0% { stroke-dashoffset: 1000; }
      100% { stroke-dashoffset: 0; }
    }
    @keyframes lf-beat {
      0%, 100% { transform: scale(1); }
      15% { transform: scale(1.18); }
      30% { transform: scale(0.96); }
      45% { transform: scale(1.08); }
      60% { transform: scale(1); }
    }
    .lf-heartbeat-icon { animation: lf-beat 2.4s ease-in-out infinite; transform-origin: center; }

    @keyframes lf-ticker {
      0% { transform: translateX(0); }
      100% { transform: translateX(-50%); }
    }
    .lf-ticker-track { animation: lf-ticker 22s linear infinite; }

    @keyframes lf-float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-14px); }
    }
    .lf-float { animation: lf-float 5s ease-in-out infinite; }

    @keyframes lf-spin-slow { to { transform: rotate(360deg); } }
    .lf-spin-slow { animation: lf-spin-slow 18s linear infinite; }

    @keyframes lf-glow-pulse {
      0%, 100% { opacity: 0.5; }
      50% { opacity: 1; }
    }
    .lf-glow-dot { animation: lf-glow-pulse 1.8s ease-in-out infinite; }

    ::selection { background: var(--vital); color: white; }

    .lf-scrollbar::-webkit-scrollbar { width: 6px; height: 6px; }
    .lf-scrollbar::-webkit-scrollbar-thumb { background: var(--border-strong); border-radius: 10px; }

    input, select, textarea { font-family: 'Inter', sans-serif; }
    input:focus, select:focus, textarea:focus, button:focus-visible, a:focus-visible {
      outline: 2px solid var(--bio);
      outline-offset: 2px;
    }

    .lf-btn { transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease, border-color .2s ease; }
    .lf-btn:hover { transform: translateY(-2px); }
    .lf-btn:active { transform: translateY(0px) scale(0.98); }

    .lf-card-hover { transition: transform 0.35s cubic-bezier(.2,.7,.2,1), border-color 0.35s ease, box-shadow .35s ease; }
    .lf-card-hover:hover { transform: translateY(-6px); border-color: var(--border-strong); }

    @media (prefers-reduced-motion: reduce) {
      .lf-reveal, .lf-heartbeat-icon, .lf-ticker-track, .lf-float, .lf-spin-slow, .lf-glow-dot, .lf-card-hover {
        animation: none !important; transition: none !important;
      }
      .lf-reveal { opacity: 1; transform: none; }
    }
  `}</style>
);
