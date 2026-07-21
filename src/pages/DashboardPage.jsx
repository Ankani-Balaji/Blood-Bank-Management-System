import React, { useEffect } from "react";
import { LogOut, Users, AlertTriangle, Droplet, ArrowRight } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useNav } from "../context/RouteContext";
import { useData } from "../context/DataContext";
import { PageBanner } from "../components/PageBanner";
import { Reveal } from "../components/Reveal";
import { Badge } from "../components/Badge";
import { Btn } from "../components/Btn";

export function DashboardPage() {
  const { user, logout } = useAuth();
  const { go } = useNav();
  const { donors, requests } = useData();

  useEffect(() => { if (!user) go("login"); }, [user]);
  if (!user) return null;

  const myGroupDonors = donors.filter((d) => d.bloodGroup === user.bloodGroup).length;
  const myGroupRequests = requests.filter((r) => r.bloodGroup === user.bloodGroup).length;

  return (
    <>
      <PageBanner eyebrow="My Account" title={`Welcome, ${user.name.split(" ")[0]}`} sub="Your donor profile and network activity at a glance." />
      <section style={{ maxWidth: 1000, margin: "0 auto", padding: "50px 20px 100px" }}>
        <Reveal className="lf-glass" style={{ borderRadius: 20, padding: 28, display: "flex", alignItems: "center", gap: 20, marginBottom: 24, flexWrap: "wrap" }}>
          <div style={{ width: 68, height: 68, borderRadius: "50%", background: "var(--vital-soft)", color: "var(--vital)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, fontWeight: 700, overflow: "hidden", flexShrink: 0 }}>
            {user.avatar ? <img src={user.avatar} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : user.name.charAt(0)}
          </div>
          <div style={{ flex: 1, minWidth: 180 }}>
            <h2 style={{ fontSize: 18, fontWeight: 700 }}>{user.name}</h2>
            <p style={{ fontSize: 13.5, color: "var(--text-secondary)" }}>{user.email}</p>
          </div>
          <Badge tone="vital">{user.bloodGroup || "Group not set"}</Badge>
          <Btn variant="danger" icon={LogOut} onClick={() => { logout(); go("home"); }}>Logout</Btn>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 24 }} data-dash-grid>
          <Reveal delay={80} className="lf-glass" style={{ borderRadius: 18, padding: 22 }}>
            <Users size={20} color="var(--vital)" style={{ marginBottom: 10 }} />
            <div className="lf-display" style={{ fontSize: 24, fontWeight: 700 }}>{myGroupDonors}</div>
            <div style={{ fontSize: 12.5, color: "var(--text-muted)" }}>Donors sharing your group</div>
          </Reveal>
          <Reveal delay={140} className="lf-glass" style={{ borderRadius: 18, padding: 22 }}>
            <AlertTriangle size={20} color="var(--amber)" style={{ marginBottom: 10 }} />
            <div className="lf-display" style={{ fontSize: 24, fontWeight: 700 }}>{myGroupRequests}</div>
            <div style={{ fontSize: 12.5, color: "var(--text-muted)" }}>Active requests matching you</div>
          </Reveal>
          <Reveal delay={200} className="lf-glass" style={{ borderRadius: 18, padding: 22 }}>
            <Droplet size={20} color="var(--bio)" style={{ marginBottom: 10 }} />
            <div className="lf-display" style={{ fontSize: 24, fontWeight: 700 }}>0</div>
            <div style={{ fontSize: 12.5, color: "var(--text-muted)" }}>Your logged donations</div>
          </Reveal>
        </div>

        <Reveal delay={260} className="lf-glass" style={{ borderRadius: 18, padding: 26, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
          <div>
            <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>Ready to help someone today?</h3>
            <p style={{ fontSize: 13, color: "var(--text-secondary)" }}>Check active emergency requests that match your blood group.</p>
          </div>
          <Btn variant="primary" icon={ArrowRight} onClick={() => go("requests")}>View Requests</Btn>
        </Reveal>
      </section>
      <style>{`@media (max-width: 760px) { [data-dash-grid] { grid-template-columns: 1fr !important; } }`}</style>
    </>
  );
}
