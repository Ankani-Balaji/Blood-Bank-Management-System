import React from "react";
import { useData } from "../context/DataContext";
import { useToast } from "../context/ToastContext";
import { PageBanner } from "../components/PageBanner";
import { CampCard } from "../components/CampCard";

export function CampsPage() {
  const { camps, reserveSeat } = useData();
  const toast = useToast();

  const onReserve = (id) => {
    const camp = camps.find((c) => c.id === id);
    if (!camp) return;
    if (camp.seatsRemaining > 0) {
      reserveSeat(id);
      toast(`Seat reserved for ${camp.title}! Check your email for a pass.`);
    } else {
      toast("Sorry, this camp is fully booked.", "error");
    }
  };

  return (
    <>
      <PageBanner eyebrow="Donation Camps" title="Upcoming Donation Camps" sub="Find community drive locations near you and reserve your donation slot in advance." />
      <section style={{ maxWidth: 1280, margin: "0 auto", padding: "50px 20px 100px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18 }} data-camp-grid>
          {camps.map((c, i) => <CampCard key={c.id} camp={c} onReserve={onReserve} delay={i * 90} />)}
        </div>
      </section>
      <style>{`@media (max-width: 900px) { [data-camp-grid] { grid-template-columns: 1fr !important; } }`}</style>
    </>
  );
}

