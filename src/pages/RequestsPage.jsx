import React, { useState, useEffect } from "react";
import { Send, Phone } from "lucide-react";
import { useData } from "../context/DataContext";
import { useNav } from "../context/RouteContext";
import { useToast } from "../context/ToastContext";
import { PageBanner } from "../components/PageBanner";
import { Reveal } from "../components/Reveal";
import { Field, inputStyle } from "../components/Field";
import { Btn } from "../components/Btn";
import { Badge } from "../components/Badge";

export function RequestsPage() {
  const { requests, addRequest } = useData();
  const { presetGroup, clearPreset } = useNav();
  const toast = useToast();
  const [form, setForm] = useState({ patientName: "", hospital: "", bloodGroup: "", units: 1, urgency: "Standard", city: "", phone: "" });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (presetGroup) {
      setForm((f) => ({ ...f, bloodGroup: presetGroup }));
      clearPreset();
    }
    // eslint-disable-next-line
  }, [presetGroup]);

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.patientName.trim()) e.patientName = "Patient name is required.";
    if (!form.hospital.trim()) e.hospital = "Hospital name and ward is required.";
    if (!form.bloodGroup) e.bloodGroup = "Please select a blood group.";
    if (!form.units || form.units < 1 || form.units > 10) e.units = "Units must be between 1 and 10.";
    if (!form.city.trim()) e.city = "City is required.";
    if (!form.phone.trim() || form.phone.trim().length < 7) e.phone = "Enter a valid contact phone number.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (e) => {
    e.preventDefault();
    if (!validate()) { toast("Please fix the highlighted fields.", "error"); return; }
    addRequest({
      id: "r_" + Date.now(),
      patientName: form.patientName.trim(),
      hospital: form.hospital.trim(),
      bloodGroup: form.bloodGroup,
      units: Number(form.units),
      urgency: form.urgency,
      city: form.city.trim(),
      phone: form.phone.trim(),
      date: new Date().toISOString().slice(0, 10),
    });
    toast("Request broadcast to the donor network.");
    setForm({ patientName: "", hospital: "", bloodGroup: "", units: 1, urgency: "Standard", city: "", phone: "" });
    setErrors({});
  };

  const urgencyTone = { Standard: "muted", Urgent: "amber", Critical: "vital" };

  return (
    <>
      <PageBanner eyebrow="Emergency Requests" title="Broadcast a Blood Request" sub="Submit an urgent request, or connect with families seeking immediate donor support." />
      <section style={{ maxWidth: 1280, margin: "0 auto", padding: "50px 20px 100px", display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: 28, alignItems: "start" }} data-req-grid>
        <Reveal as="form" onSubmit={submit} noValidate className="lf-glass" style={{ borderRadius: 20, padding: 26, display: "grid", gap: 16 }}>
          <h2 style={{ fontSize: 17, fontWeight: 700 }}>Submit Blood Request</h2>
          <Field label="Patient Name" error={errors.patientName}>
            <input value={form.patientName} onChange={update("patientName")} style={inputStyle(errors.patientName)} />
          </Field>
          <Field label="Hospital Name & Ward" error={errors.hospital}>
            <input value={form.hospital} onChange={update("hospital")} style={inputStyle(errors.hospital)} />
          </Field>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <Field label="Blood Group" error={errors.bloodGroup}>
              <select value={form.bloodGroup} onChange={update("bloodGroup")} style={inputStyle(errors.bloodGroup)}>
                <option value="">Select</option>
                {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((g) => <option key={g} value={g}>{g}</option>)}
              </select>
            </Field>
            <Field label="Units Needed" error={errors.units}>
              <input type="number" min="1" max="10" value={form.units} onChange={update("units")} style={inputStyle(errors.units)} />
            </Field>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <Field label="Urgency Level">
              <select value={form.urgency} onChange={update("urgency")} style={inputStyle(false)}>
                <option value="Standard">Standard (48 hrs)</option>
                <option value="Urgent">Urgent (24 hrs)</option>
                <option value="Critical">Critical (Immediate)</option>
              </select>
            </Field>
            <Field label="City" error={errors.city}>
              <input value={form.city} onChange={update("city")} style={inputStyle(errors.city)} />
            </Field>
          </div>
          <Field label="Attendant Contact Phone" error={errors.phone}>
            <input type="tel" value={form.phone} onChange={update("phone")} style={inputStyle(errors.phone)} placeholder="+1 555-0199" />
          </Field>
          <Btn type="submit" variant="primary" icon={Send} full style={{ padding: 14 }}>Broadcast Request</Btn>
        </Reveal>

        <div>
          <h2 style={{ fontSize: 17, fontWeight: 700, marginBottom: 16 }}>Active Live Broadcasts</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {requests.map((r, i) => (
              <Reveal key={r.id} delay={i * 60} className="lf-glass lf-card-hover" style={{ borderRadius: 18, padding: 20, display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 16, alignItems: "center" }} data-req-card>
                <div className="lf-display" style={{ width: 52, height: 52, borderRadius: 14, background: "var(--vital-soft)", color: "var(--vital)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 15 }}>
                  {r.bloodGroup}
                </div>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4, flexWrap: "wrap" }}>
                    <h3 style={{ fontSize: 15, fontWeight: 700 }}>{r.patientName}</h3>
                    <Badge tone={urgencyTone[r.urgency]}>{r.urgency}</Badge>
                  </div>
                  <p style={{ fontSize: 13, color: "var(--text-secondary)" }}>{r.hospital} &middot; {r.city} &middot; {r.units} unit{r.units > 1 ? "s" : ""} needed</p>
                </div>
                <a href={`tel:${r.phone.replace(/\s/g, "")}`} style={{ display: "flex", alignItems: "center", gap: 6, background: "var(--surface-strong)", border: "1px solid var(--border)", borderRadius: 10, padding: "9px 12px", color: "var(--text-primary)", textDecoration: "none", fontSize: 12.5, fontWeight: 600, whiteSpace: "nowrap" }}>
                  <Phone size={12} /> Contact
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <style>{`
        @media (max-width: 900px) { [data-req-grid] { grid-template-columns: 1fr !important; } }
        @media (max-width: 480px) { [data-req-card] { grid-template-columns: auto 1fr !important; } [data-req-card] a { grid-column: 1 / -1; margin-top: 8px; } }
      `}</style>
    </>
  );
}

