import React from "react";
import { AlertTriangle, Droplet, Activity, Radar } from "lucide-react";
import { useData } from "../context/DataContext";
import { useNav } from "../context/RouteContext";

export function EmergencyTicker() {
  const { requests } = useData();
  const { go } = useNav();
  const critical = requests.filter((r) => r.urgency === "Critical").concat(requests).slice(0, 4);
  const text = critical.map((r) => `${r.urgency.toUpperCase()}: ${r.bloodGroup} needed at ${r.hospital}, ${r.city} — Contact ${r.phone}`).join("   //   ");
  return (
    <button
      onClick={() => go("requests")}
      style={{ width: "100%", display: "flex", alignItems: "stretch", background: "var(--vital-soft)", border: "none", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", cursor: "pointer", overflow: "hidden", textAlign: "left" }}
    >
      <span style={{ background: "var(--vital)", color: "#fff", fontWeight: 700, fontSize: 12.5, letterSpacing: "0.05em", padding: "10px 16px", display: "flex", alignItems: "center", gap: 8, flexShrink: 0, textTransform: "uppercase" }}>
        <AlertTriangle size={14} /> Live Alerts
      </span>
      <span style={{ flex: 1, overflow: "hidden", position: "relative", display: "flex", alignItems: "center" }}>
        <span className="lf-mono lf-ticker-track" style={{ display: "inline-block", whiteSpace: "nowrap", padding: "0 20px", color: "var(--vital)", fontSize: 13 }}>
          {text}&nbsp;&nbsp;&nbsp;&nbsp;{text}
        </span>
      </span>
    </button>
  );
}

export function HeroVisual() {
  return (
    <div style={{ position: "relative", height: 380, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div className="lf-spin-slow" style={{ position: "absolute", width: 340, height: 340, borderRadius: "50%", border: "1px dashed var(--border-strong)" }} />
      <div style={{ position: "absolute", width: 250, height: 250, borderRadius: "50%", background: "radial-gradient(circle, var(--vital-soft), transparent 70%)" }} />
      <div className="lf-glass lf-float" style={{ position: "relative", width: 168, height: 168, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "var(--shadow-glow)" }}>
        <Droplet size={72} color="var(--vital)" fill="var(--vital)" className="lf-heartbeat-icon" />
      </div>

      <div className="lf-glass lf-float" style={{ position: "absolute", top: 6, left: 0, borderRadius: 16, padding: "10px 14px", display: "flex", alignItems: "center", gap: 8, animationDelay: "0.4s" }}>
        <span className="lf-glow-dot" style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--bio)" }} />
        <span className="lf-mono" style={{ fontSize: 12 }}>3,820 units live</span>
      </div>
      <div className="lf-glass lf-float" style={{ position: "absolute", bottom: 14, right: -6, borderRadius: 16, padding: "10px 14px", display: "flex", alignItems: "center", gap: 8, animationDelay: "1.1s" }}>
        <Activity size={14} color="var(--vital)" />
        <span className="lf-mono" style={{ fontSize: 12 }}>180 hospitals synced</span>
      </div>
      <div className="lf-glass lf-float" style={{ position: "absolute", bottom: 60, left: -18, borderRadius: 16, padding: "10px 14px", display: "flex", alignItems: "center", gap: 8, animationDelay: "0.7s" }}>
        <Radar size={14} color="var(--plasma)" />
        <span className="lf-mono" style={{ fontSize: 12 }}>O- critical: 14 units</span>
      </div>
    </div>
  );
}

