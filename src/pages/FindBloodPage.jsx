import React, { useState } from "react";
import { X, Search, MapPin, Activity, Phone } from "lucide-react";
import { useData } from "../context/DataContext";
import { PageBanner } from "../components/PageBanner";
import { Reveal } from "../components/Reveal";
import { Field, inputStyle } from "../components/Field";
import { Btn } from "../components/Btn";
import { Badge } from "../components/Badge";

export function FindBloodPage() {
  const { donors } = useData();
  const [group, setGroup] = useState("");
  const [city, setCity] = useState("");

  const filtered = donors.filter((d) => (group === "" || d.bloodGroup === group) && (city === "" || d.city.toLowerCase().includes(city.toLowerCase())));

  return (
    <>
      <PageBanner eyebrow="Find Blood" title="Search Available Donors" sub="Filter our verified donor network by blood group and city to find help nearby." />
      <section style={{ maxWidth: 1280, margin: "0 auto", padding: "50px 20px 100px" }}>
        <Reveal className="lf-glass" style={{ borderRadius: 20, padding: 22, display: "grid", gridTemplateColumns: "1fr 1fr auto", gap: 14, alignItems: "end", marginBottom: 34 }} data-filter-grid>
          <Field label="Blood Group">
            <select value={group} onChange={(e) => setGroup(e.target.value)} style={inputStyle(false)}>
              <option value="">All Groups</option>
              {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((g) => <option key={g} value={g}>{g}</option>)}
            </select>
          </Field>
          <Field label="City">
            <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="e.g. Chicago" style={inputStyle(false)} />
          </Field>
          <Btn variant="ghost" icon={X} onClick={() => { setGroup(""); setCity(""); }}>Clear</Btn>
        </Reveal>

        <p style={{ color: "var(--text-muted)", fontSize: 13, marginBottom: 18 }}>{filtered.length} verified donor{filtered.length !== 1 ? "s" : ""} found</p>

        {filtered.length === 0 ? (
          <div className="lf-glass" style={{ borderRadius: 18, padding: 60, textAlign: "center" }}>
            <Search size={30} color="var(--text-muted)" style={{ marginBottom: 12 }} />
            <p style={{ color: "var(--text-secondary)" }}>No verified donors matched your search criteria.</p>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }} data-donor-grid>
            {filtered.map((d, i) => (
              <Reveal key={d.id} delay={i * 60} className="lf-glass lf-card-hover" style={{ borderRadius: 18, padding: 22 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                  <div className="lf-display" style={{ fontSize: 22, fontWeight: 700, color: "var(--vital)" }}>{d.bloodGroup}</div>
                  <Badge tone="bio">Verified</Badge>
                </div>
                <h3 style={{ fontSize: 15.5, fontWeight: 700, marginBottom: 6 }}>{d.name}</h3>
                <p style={{ fontSize: 13, color: "var(--text-secondary)", display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}><MapPin size={12} /> {d.city} &middot; Age {d.age}</p>
                <p style={{ fontSize: 13, color: "var(--text-secondary)", display: "flex", alignItems: "center", gap: 6, marginBottom: 16 }}><Activity size={12} /> {d.totalDonations} donations to date</p>
                <a href={`tel:${d.phone.replace(/\s/g, "")}`} style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, background: "var(--surface-strong)", border: "1px solid var(--border)", borderRadius: 12, padding: "10px", color: "var(--text-primary)", textDecoration: "none", fontSize: 13.5, fontWeight: 600 }}>
                  <Phone size={13} /> {d.phone}
                </a>
              </Reveal>
            ))}
          </div>
        )}
      </section>
      <style>{`
        @media (max-width: 900px) { [data-donor-grid] { grid-template-columns: repeat(2, 1fr) !important; } [data-filter-grid] { grid-template-columns: 1fr !important; } }
        @media (max-width: 560px) { [data-donor-grid] { grid-template-columns: 1fr !important; } }
      `}</style>
    </>
  );
}

