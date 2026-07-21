import React from "react";
import { Target, Eye, ShieldCheck, HeartPulse, Building2, Sparkles, Users } from "lucide-react";
import { PageBanner } from "../components/PageBanner";
import { Reveal } from "../components/Reveal";
import { SectionHeader } from "../components/SectionHeader";

export function AboutPage() {
  const pillars = [
    { icon: Target, title: "Our Mission", body: "Eliminate blood-shortage fatalities by providing a seamless, transparent platform connecting voluntary donors with nearby critical hospital needs in real time." },
    { icon: Eye, title: "Our Vision", body: "A connected healthcare ecosystem where safe, tested blood products reach any emergency request within thirty minutes, anywhere in the network." },
    { icon: ShieldCheck, title: "Quality Assurance", body: "Partnered exclusively with certified blood banks adhering to rigorous international testing and safe cold-chain storage protocols." },
  ];

  const timeline = [
    { year: "2018", title: "Platform Conception", body: "Launched as a regional hotline helping emergency rooms locate rare blood types during critical surgeries." },
    { year: "2021", title: "Digital Network Expansion", body: "Moved to a full web platform, onboarding 50+ partner hospitals and over 5,000 voluntary donors across ten metro areas." },
    { year: "2024", title: "Real-Time Dispatch Integration", body: "Introduced automated emergency alerts and geo-fenced donor notifications, dropping average response times under 45 minutes." },
    { year: "2026", title: "Predictive Vital-Match Engine", body: "Rolled out a predictive matching layer that forecasts regional shortages before they happen, and this modernized donor experience." },
  ];

  const gallery = [
    { icon: HeartPulse, label: "Mobile Donation Van" },
    { icon: Building2, label: "Hospital Screening Center" },
    { icon: Sparkles, label: "Donor Recognition Ceremony" },
    { icon: Users, label: "University Camp 2026" },
  ];

  return (
    <>
      <PageBanner eyebrow="About LifeFlow" title="Bridging Donors & Patients" sub="Building a zero-delay healthcare infrastructure, powered by community voluntary action." />

      <section style={{ maxWidth: 1280, margin: "0 auto", padding: "70px 20px 20px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18 }} data-pillar-grid>
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 100} className="lf-glass lf-card-hover" style={{ borderRadius: 20, padding: 28 }}>
              <div style={{ width: 48, height: 48, borderRadius: 12, background: "var(--vital-soft)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 18 }}>
                <p.icon size={22} color="var(--vital)" />
              </div>
              <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 10 }}>{p.title}</h3>
              <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.65 }}>{p.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section style={{ maxWidth: 900, margin: "0 auto", padding: "90px 20px 20px" }}>
        <SectionHeader eyebrow="Our Journey" title="Milestones & Achievements" sub="How a small regional initiative grew into a national emergency response network." />
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {timeline.map((t, i) => (
            <Reveal key={t.year} delay={i * 100} style={{ display: "flex", gap: 22, position: "relative", paddingBottom: i === timeline.length - 1 ? 0 : 36 }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 }}>
                <div style={{ width: 14, height: 14, borderRadius: "50%", background: "var(--vital)", boxShadow: "0 0 0 4px var(--vital-soft)", marginTop: 4 }} />
                {i !== timeline.length - 1 && <div style={{ width: 2, flex: 1, background: "var(--border)", marginTop: 6 }} />}
              </div>
              <div className="lf-glass" style={{ borderRadius: 16, padding: "18px 22px", flex: 1, marginTop: -4 }}>
                <span className="lf-mono" style={{ color: "var(--vital)", fontWeight: 700, fontSize: 13 }}>{t.year}</span>
                <h3 style={{ fontSize: 16, fontWeight: 700, margin: "6px 0 8px" }}>{t.title}</h3>
                <p style={{ fontSize: 13.5, color: "var(--text-secondary)", lineHeight: 1.6 }}>{t.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section style={{ maxWidth: 1280, margin: "0 auto", padding: "90px 20px 100px" }}>
        <SectionHeader eyebrow="Community" title="Drive & Gallery Highlights" sub="Snapshots from recent donation drives and volunteer recognition events." />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }} data-gallery-grid>
          {gallery.map((g, i) => (
            <Reveal key={g.label} delay={i * 80} className="lf-glass lf-card-hover" style={{ borderRadius: 18, aspectRatio: "1", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, textAlign: "center", padding: 16 }}>
              <g.icon size={30} color="var(--bio)" />
              <span style={{ fontSize: 12.5, color: "var(--text-secondary)" }}>{g.label}</span>
            </Reveal>
          ))}
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          [data-pillar-grid] { grid-template-columns: 1fr !important; }
          [data-gallery-grid] { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </>
  );
}

