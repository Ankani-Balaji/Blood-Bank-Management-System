import React from "react";
import { Calendar, Armchair, Users, MapPin, Ticket } from "lucide-react";
import { useCountdown } from "../hooks/useCountdown";
import { Reveal } from "./Reveal";
import { Badge } from "./Badge";
import { Btn } from "./Btn";


export function CampCard({ camp, onReserve, delay }) {
  const { left, days, hours, minutes, seconds } = useCountdown(camp.date);
  const pad = (n) => String(n).padStart(2, "0");
  const fillPct = Math.round((camp.seatsRemaining / camp.seatsTotal) * 100);

  return (
    <Reveal delay={delay} className="lf-glass lf-card-hover" style={{ borderRadius: 20, padding: 24, display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Badge tone="bio"><Calendar size={11} /> Upcoming</Badge>
        <span className="lf-mono" style={{ fontSize: 12, color: "var(--text-muted)", display: "flex", alignItems: "center", gap: 5 }}>
          <Armchair size={12} /> {camp.seatsRemaining} left
        </span>
      </div>
      <div>
        <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 8 }}>{camp.title}</h3>
        <p style={{ fontSize: 13, color: "var(--text-secondary)", display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}><Users size={12} color="var(--vital)" /> {camp.organizer}</p>
        <p style={{ fontSize: 13, color: "var(--text-secondary)", display: "flex", alignItems: "center", gap: 6 }}><MapPin size={12} color="var(--vital)" /> {camp.location}</p>
      </div>

      <div style={{ height: 5, borderRadius: 999, background: "var(--surface-strong)", overflow: "hidden" }}>
        <div style={{ width: `${fillPct}%`, height: "100%", background: "linear-gradient(90deg, var(--bio), var(--vital))", transition: "width 0.4s ease" }} />
      </div>

      {left <= 0 ? (
        <div style={{ textAlign: "center", padding: "14px 0", color: "var(--bio)", fontWeight: 700, fontSize: 13.5 }}>Camp In Progress / Ended</div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
          {[["Days", days], ["Hrs", hours], ["Min", minutes], ["Sec", seconds]].map(([label, val]) => (
            <div key={label} style={{ background: "var(--surface-strong)", borderRadius: 10, padding: "8px 4px", textAlign: "center" }}>
              <div className="lf-mono" style={{ fontSize: 16, fontWeight: 700 }}>{pad(val)}</div>
              <div style={{ fontSize: 10, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em" }}>{label}</div>
            </div>
          ))}
        </div>
      )}

      <Btn variant={camp.seatsRemaining > 0 ? "primary" : "ghost"} icon={Ticket} full disabled={camp.seatsRemaining <= 0} onClick={() => onReserve(camp.id)}>
        {camp.seatsRemaining > 0 ? "Reserve Seat" : "Fully Booked"}
      </Btn>
    </Reveal>
  );
}

