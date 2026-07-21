import React, { useState } from "react";
import { Heart } from "lucide-react";
import { useData } from "../context/DataContext";
import { useToast } from "../context/ToastContext";
import { PageBanner } from "../components/PageBanner";
import { Reveal } from "../components/Reveal";
import { Field, inputStyle } from "../components/Field";
import { Btn } from "../components/Btn";

export function DonorPage() {
  const { addDonor } = useData();
  const toast = useToast();
  const [form, setForm] = useState({ fullName: "", age: "", weight: "", bloodGroup: "", city: "", phone: "" });
  const [errors, setErrors] = useState({});

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 3) e.fullName = "Full name must be at least 3 characters long.";
    if (!form.age || form.age < 18 || form.age > 65) e.age = "Donor age must be between 18 and 65 years.";
    if (!form.weight || form.weight < 50) e.weight = "Minimum weight requirement is 50 kg.";
    if (!form.bloodGroup) e.bloodGroup = "Please select your blood group.";
    if (!form.city.trim()) e.city = "City is required.";
    if (!form.phone.trim() || form.phone.trim().length < 7) e.phone = "Enter a valid contact phone number.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (e) => {
    e.preventDefault();
    if (!validate()) { toast("Please fix the highlighted fields.", "error"); return; }
    addDonor({
      id: "d_" + Date.now(),
      name: form.fullName.trim(),
      age: Number(form.age),
      bloodGroup: form.bloodGroup,
      city: form.city.trim(),
      phone: form.phone.trim(),
      totalDonations: 0,
    });
    toast(`Thank you, ${form.fullName.trim()}! You're now a registered donor.`);
    setForm({ fullName: "", age: "", weight: "", bloodGroup: "", city: "", phone: "" });
    setErrors({});
  };

  return (
    <>
      <PageBanner eyebrow="Become a Donor" title="Voluntary Donor Registration" sub="Join the active donor network and be ready to help save lives in critical emergencies." />
      <section style={{ maxWidth: 720, margin: "0 auto", padding: "50px 20px 100px" }}>
        <Reveal as="form" onSubmit={submit} noValidate className="lf-glass" style={{ borderRadius: 22, padding: "36px 32px", display: "grid", gap: 20 }}>
          <Field label="Full Legal Name" error={errors.fullName}>
            <input value={form.fullName} onChange={update("fullName")} style={inputStyle(errors.fullName)} placeholder="Jane Doe" />
          </Field>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }} data-2col>
            <Field label="Age (18-65)" error={errors.age}>
              <input type="number" value={form.age} onChange={update("age")} style={inputStyle(errors.age)} placeholder="28" />
            </Field>
            <Field label="Weight in kg (min 50)" error={errors.weight}>
              <input type="number" value={form.weight} onChange={update("weight")} style={inputStyle(errors.weight)} placeholder="62" />
            </Field>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }} data-2col>
            <Field label="Blood Group" error={errors.bloodGroup}>
              <select value={form.bloodGroup} onChange={update("bloodGroup")} style={inputStyle(errors.bloodGroup)}>
                <option value="">Select Group</option>
                {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((g) => <option key={g} value={g}>{g}</option>)}
              </select>
            </Field>
            <Field label="City" error={errors.city}>
              <input value={form.city} onChange={update("city")} style={inputStyle(errors.city)} placeholder="Chicago" />
            </Field>
          </div>
          <Field label="Mobile Contact Phone" error={errors.phone}>
            <input type="tel" value={form.phone} onChange={update("phone")} style={inputStyle(errors.phone)} placeholder="+1 555-0100" />
          </Field>
          <Btn type="submit" variant="primary" icon={Heart} full style={{ padding: 15, marginTop: 6 }}>Complete Registration</Btn>
          <p style={{ fontSize: 12, color: "var(--text-muted)", textAlign: "center" }}>By registering you agree to be contacted for verified, urgent donation requests only.</p>
        </Reveal>
      </section>
      <style>{`@media (max-width: 560px) { [data-2col] { grid-template-columns: 1fr !important; } }`}</style>
    </>
  );
}

