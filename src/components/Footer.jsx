import React from "react";
import { Droplet, Twitter, Instagram, Github, Mail, ArrowUp } from "lucide-react";
import { useNav } from "../context/RouteContext";

export function Footer() {
  const { go } = useNav();
  return (
    <footer style={{ borderTop: "1px solid var(--border)", marginTop: 80, position: "relative", zIndex: 1 }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "56px 20px 32px", display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr", gap: 32 }} data-footer-grid>
        <div>
          <div className="lf-display" style={{ display: "flex", alignItems: "center", gap: 9, fontWeight: 700, fontSize: 20, marginBottom: 12 }}>
            <Droplet size={22} color="var(--vital)" fill="var(--vital)" />
            LifeFlow<span style={{ color: "var(--bio)" }}>.</span>
          </div>
          <p style={{ color: "var(--text-secondary)", fontSize: 14, lineHeight: 1.7, maxWidth: 320 }}>
            A predictive donor-matching network connecting voluntary blood donors with patients in critical need, in real time.
          </p>
          <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
            {[Twitter, Instagram, Github].map((Icon, i) => (
              <a key={i} href="#contact" onClick={(e) => { e.preventDefault(); go("contact"); }} style={{ width: 36, height: 36, borderRadius: 10, background: "var(--surface)", border: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-secondary)" }}>
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 style={{ fontSize: 13, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-muted)", marginBottom: 16 }}>Navigate</h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
            {[["find-blood", "Find Donors"], ["donor", "Donor Registration"], ["requests", "Emergency Request"], ["camps", "Donation Camps"]].map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} onClick={(e) => { e.preventDefault(); go(id); }} style={{ color: "var(--text-secondary)", textDecoration: "none", fontSize: 14 }}>{label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 style={{ fontSize: 13, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-muted)", marginBottom: 16 }}>Emergency Hotline</h4>
          <a href="tel:+18005555433" style={{ color: "var(--vital)", fontWeight: 700, fontSize: 20, textDecoration: "none" }} className="lf-display">+1 (800) 555-LIFE</a>
          <p style={{ color: "var(--text-secondary)", fontSize: 13.5, marginTop: 10 }}>Available 24/7 for critical dispatch coordination.</p>
          <a href="mailto:dispatch@lifeflow.example" style={{ color: "var(--bio)", fontSize: 13.5, display: "inline-flex", alignItems: "center", gap: 6, marginTop: 8, textDecoration: "none" }}>
            <Mail size={13} /> dispatch@lifeflow.example
          </a>
        </div>
      </div>
      <div style={{ borderTop: "1px solid var(--border)", padding: "18px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", maxWidth: 1280, margin: "0 auto", flexWrap: "wrap", gap: 10 }}>
        <p style={{ color: "var(--text-muted)", fontSize: 12.5, margin: 0 }}>&copy; 2026 LifeFlow Network. Front-end prototype &mdash; no live medical data.</p>
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} style={{ display: "flex", alignItems: "center", gap: 6, background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 999, padding: "8px 14px", fontSize: 12.5, color: "var(--text-secondary)", cursor: "pointer" }}>
          <ArrowUp size={13} /> Back to top
        </button>
      </div>
      <style>{`
        @media (max-width: 760px) {
          [data-footer-grid] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}

