import React, { useState } from "react";
import { Search, ChevronDown } from "lucide-react";
import { seedFaqs } from "../data/seedData";
import { PageBanner } from "../components/PageBanner";
import { Reveal } from "../components/Reveal";
import { inputStyle } from "../components/Field";

export function FaqPage() {
  const [query, setQuery] = useState("");
  const [openIdx, setOpenIdx] = useState(null);

  const filtered = seedFaqs.filter((f) => (f.q + " " + f.a).toLowerCase().includes(query.toLowerCase()));

  return (
    <>
      <PageBanner eyebrow="Support" title="Frequently Asked Questions" sub="Find immediate answers about blood donation procedures, safety, and donor guidelines." />
      <section style={{ maxWidth: 780, margin: "0 auto", padding: "50px 20px 100px" }}>
        <Reveal style={{ position: "relative", marginBottom: 28 }}>
          <Search size={17} style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search FAQ topics (e.g. eligibility, pain, frequency)..."
            style={{ ...inputStyle(false), paddingLeft: 44, borderRadius: 999, padding: "14px 16px 14px 44px" }}
          />
        </Reveal>

        {filtered.length === 0 ? (
          <p style={{ textAlign: "center", color: "var(--text-muted)", padding: 40 }}>No matching questions found.</p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {filtered.map((f, i) => {
              const isOpen = openIdx === i;
              return (
                <Reveal key={f.q} delay={i * 50} className="lf-glass" style={{ borderRadius: 16, overflow: "hidden" }}>
                  <button
                    onClick={() => setOpenIdx(isOpen ? null : i)}
                    style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 14, padding: "18px 20px", background: "transparent", border: "none", cursor: "pointer", textAlign: "left", color: "var(--text-primary)", fontSize: 14.5, fontWeight: 600 }}
                  >
                    {f.q}
                    <ChevronDown size={16} style={{ flexShrink: 0, transform: isOpen ? "rotate(180deg)" : "none", transition: "transform 0.25s ease", color: "var(--vital)" }} />
                  </button>
                  <div style={{ maxHeight: isOpen ? 200 : 0, overflow: "hidden", transition: "max-height 0.3s ease" }}>
                    <p style={{ padding: "0 20px 20px", fontSize: 13.5, color: "var(--text-secondary)", lineHeight: 1.65 }}>{f.a}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        )}
      </section>
    </>
  );
}

