import React from "react";
import { Search, Heart, Users, HeartPulse, Droplet, CheckCircle2, Building2, ArrowRight, Sparkles } from "lucide-react";
import { useNav } from "../context/RouteContext";
import { useData } from "../context/DataContext";
import { Reveal } from "../components/Reveal";
import { Badge } from "../components/Badge";
import { Btn } from "../components/Btn";
import { StatCounter } from "../components/StatCounter";
import { SectionHeader } from "../components/SectionHeader";
import { PulseLine } from "../components/PulseLine";
import { HeroVisual, EmergencyTicker } from "../components/HomeExtras";

export function HomePage() {
  const { go, setPresetGroup } = useNav();
  const { inventory } = useData();

  const statusOf = (units) => (units === 0 ? { tone: "vital", label: "Out of Stock" } : units < 60 ? { tone: "amber", label: "Critical Low" } : { tone: "bio", label: "In Stock" });

  const steps = [
    { n: "01", title: "Digital Registration", body: "Complete a quick medical history questionnaire through the mobile-responsive donor portal.", icon: Users },
    { n: "02", title: "Health Screening", body: "Receive a brief mini-physical covering hemoglobin, pulse rate, and blood pressure checks.", icon: HeartPulse },
    { n: "03", title: "Donation Step", body: "Relax in a specialized donor chair while a trained professional collects one pint of blood.", icon: Droplet },
    { n: "04", title: "Recovery & Refreshments", body: "Enjoy complimentary snacks while resting for fifteen minutes before you leave.", icon: CheckCircle2 },
  ];

  return (
    <>
      <section style={{ maxWidth: 1280, margin: "0 auto", padding: "68px 20px 40px", display: "grid", gridTemplateColumns: "1.05fr 0.95fr", gap: 40, alignItems: "center" }} data-hero-grid>
        <Reveal>
          <Badge tone="vital"><span className="lf-glow-dot" style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--vital)" }} /> Live Donor Network</Badge>
          <h1 className="lf-display" style={{ fontSize: "clamp(2.3rem, 5vw, 3.6rem)", fontWeight: 700, lineHeight: 1.08, margin: "20px 0 20px" }}>
            Donate Blood,<br />
            <span style={{ color: "var(--vital)" }}>Save Lives</span> — Instantly.
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: 17, lineHeight: 1.7, maxWidth: 480 }}>
            LifeFlow connects verified voluntary donors with patients in urgent, critical need across a live network of regional healthcare partners.
          </p>
          <div style={{ display: "flex", gap: 14, marginTop: 32, flexWrap: "wrap" }}>
            <Btn variant="primary" icon={Search} onClick={() => go("find-blood")}>Find Blood Now</Btn>
            <Btn variant="outline" icon={Heart} onClick={() => go("donor")}>Register as Donor</Btn>
          </div>
          <div style={{ display: "flex", gap: 28, marginTop: 40 }}>
            {[["12.4K+", "Registered Donors"], ["180+", "Partner Hospitals"], ["9.1K+", "Requests Fulfilled"]].map(([n, l]) => (
              <div key={l}>
                <div className="lf-display" style={{ fontSize: 22, fontWeight: 700 }}>{n}</div>
                <div style={{ fontSize: 12.5, color: "var(--text-muted)" }}>{l}</div>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal delay={150}><HeroVisual /></Reveal>
      </section>

      <EmergencyTicker />

      <section style={{ maxWidth: 1280, margin: "0 auto", padding: "64px 20px 20px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 18 }} data-stats-grid>
          <StatCounter icon={Users} target={12450} label="Registered Donors" />
          <StatCounter icon={Droplet} target={3820} label="Units Available" />
          <StatCounter icon={CheckCircle2} target={9150} label="Requests Fulfilled" />
          <StatCounter icon={Building2} target={180} label="Partner Hospitals" />
        </div>
      </section>

      <section style={{ maxWidth: 1280, margin: "0 auto", padding: "80px 20px 20px" }}>
        <SectionHeader eyebrow="Live Inventory" title="Real-Time Inventory Status" sub="Inventory levels synced across every connected regional repository, refreshed continuously." />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }} data-inventory-grid>
          {inventory.map((item, i) => {
            const s = statusOf(item.units);
            return (
              <Reveal key={item.group} delay={i * 60} className="lf-glass lf-card-hover" style={{ borderRadius: 18, padding: 22 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div className="lf-display" style={{ fontSize: 26, fontWeight: 700, color: "var(--vital)" }}>{item.group}</div>
                  <Badge tone={s.tone}>{s.label}</Badge>
                </div>
                <p style={{ marginTop: 14, fontSize: 13.5, color: "var(--text-secondary)" }}>Available</p>
                <p className="lf-mono" style={{ fontSize: 20, fontWeight: 600, marginTop: 2 }}>{item.units} <span style={{ fontSize: 12, color: "var(--text-muted)" }}>units</span></p>
                <button
                  onClick={() => { setPresetGroup(item.group); go("requests"); }}
                  style={{ marginTop: 14, width: "100%", background: "var(--surface-strong)", border: "1px solid var(--border)", borderRadius: 10, padding: "9px", fontSize: 12.5, color: "var(--text-primary)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}
                >
                  Request this type <ArrowRight size={12} />
                </button>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section style={{ maxWidth: 1280, margin: "0 auto", padding: "90px 20px 20px" }}>
        <SectionHeader eyebrow="The Process" title="Simplified Donation Process" sub="Four steps stand between you and helping save up to three lives in under an hour." />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }} data-steps-grid>
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 90} className="lf-glass lf-card-hover" style={{ borderRadius: 18, padding: 24, position: "relative" }}>
              <span className="lf-mono" style={{ position: "absolute", top: 16, right: 18, fontSize: 12, color: "var(--text-muted)" }}>{s.n}</span>
              <div style={{ width: 46, height: 46, borderRadius: 12, background: "var(--vital-soft)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
                <s.icon size={20} color="var(--vital)" />
              </div>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>{s.title}</h3>
              <p style={{ fontSize: 13.5, color: "var(--text-secondary)", lineHeight: 1.6 }}>{s.body}</p>
            </Reveal>
          ))}
        </div>
        <PulseLine height={70} />
      </section>

      <section style={{ maxWidth: 1280, margin: "0 auto", padding: "20px 20px 100px" }}>
        <Reveal className="lf-glass" style={{ borderRadius: 28, padding: "56px 40px", textAlign: "center", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 30% 20%, var(--vital-soft), transparent 55%)", pointerEvents: "none" }} />
          <Sparkles size={26} color="var(--bio)" style={{ marginBottom: 14 }} />
          <h2 className="lf-display" style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 700, marginBottom: 12 }}>One pint. Up to three lives.</h2>
          <p style={{ color: "var(--text-secondary)", maxWidth: 460, margin: "0 auto 26px" }}>Join a network of 12,000+ active donors keeping emergency rooms supplied around the clock.</p>
          <Btn variant="primary" icon={Heart} onClick={() => go("donor")}>Become a Donor</Btn>
        </Reveal>
      </section>

      <style>{`
        @media (max-width: 900px) {
          [data-hero-grid] { grid-template-columns: 1fr !important; }
          [data-stats-grid] { grid-template-columns: repeat(2, 1fr) !important; }
          [data-inventory-grid] { grid-template-columns: repeat(2, 1fr) !important; }
          [data-steps-grid] { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 540px) {
          [data-stats-grid] { grid-template-columns: 1fr !important; }
          [data-inventory-grid] { grid-template-columns: 1fr !important; }
          [data-steps-grid] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
