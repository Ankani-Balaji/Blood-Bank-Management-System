import React, { useState } from "react";
import { Phone, Mail, Clock, Send } from "lucide-react";
import { useData } from "../context/DataContext";
import { useToast } from "../context/ToastContext";
import { PageBanner } from "../components/PageBanner";
import { Reveal } from "../components/Reveal";
import { Field, inputStyle } from "../components/Field";
import { Btn } from "../components/Btn";

export function ContactPage() {
  const { addMessage } = useData();
  const toast = useToast();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required.";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email address.";
    if (!form.subject.trim()) e.subject = "Subject is required.";
    if (!form.message.trim() || form.message.trim().length < 10) e.message = "Message must be at least 10 characters.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (e) => {
    e.preventDefault();
    if (!validate()) { toast("Please fix the highlighted fields.", "error"); return; }
    addMessage({ ...form, id: "m_" + Date.now(), date: new Date().toISOString() });
    toast("Message sent! Our team will respond within one business day.");
    setForm({ name: "", email: "", subject: "", message: "" });
    setErrors({});
  };

  const infoCards = [
    { icon: Phone, title: "Emergency Hotline", body: "+1 (800) 555-LIFE", href: "tel:+18005555433" },
    { icon: Mail, title: "Email Dispatch", body: "dispatch@lifeflow.example", href: "mailto:dispatch@lifeflow.example" },
    { icon: Clock, title: "Response Time", body: "Under 45 minutes for critical requests" },
  ];

  return (
    <>
      <PageBanner eyebrow="Get In Touch" title="Contact the LifeFlow Team" sub="Questions, partnership requests, or feedback — we're listening around the clock." />
      <section style={{ maxWidth: 1280, margin: "0 auto", padding: "50px 20px 100px", display: "grid", gridTemplateColumns: "1fr 1.3fr", gap: 28 }} data-contact-grid>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {infoCards.map((c, i) => (
            <Reveal key={c.title} delay={i * 80} className="lf-glass lf-card-hover" style={{ borderRadius: 18, padding: 22, display: "flex", gap: 16, alignItems: "flex-start" }}>
              <div style={{ width: 42, height: 42, borderRadius: 12, background: "var(--vital-soft)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <c.icon size={18} color="var(--vital)" />
              </div>
              <div>
                <h3 style={{ fontSize: 14.5, fontWeight: 700, marginBottom: 4 }}>{c.title}</h3>
                {c.href ? (
                  <a href={c.href} style={{ fontSize: 13.5, color: "var(--bio)", textDecoration: "none" }}>{c.body}</a>
                ) : (
                  <p style={{ fontSize: 13.5, color: "var(--text-secondary)" }}>{c.body}</p>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal as="form" onSubmit={submit} noValidate className="lf-glass" style={{ borderRadius: 20, padding: 28, display: "grid", gap: 16 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }} data-2col>
            <Field label="Full Name" error={errors.name}>
              <input value={form.name} onChange={update("name")} style={inputStyle(errors.name)} />
            </Field>
            <Field label="Email Address" error={errors.email}>
              <input type="email" value={form.email} onChange={update("email")} style={inputStyle(errors.email)} />
            </Field>
          </div>
          <Field label="Subject" error={errors.subject}>
            <input value={form.subject} onChange={update("subject")} style={inputStyle(errors.subject)} />
          </Field>
          <Field label="Message" error={errors.message}>
            <textarea value={form.message} onChange={update("message")} rows={6} style={{ ...inputStyle(errors.message), resize: "vertical", fontFamily: "inherit" }} />
          </Field>
          <Btn type="submit" variant="primary" icon={Send} full style={{ padding: 14 }}>Send Message</Btn>
        </Reveal>
      </section>
      <style>{`@media (max-width: 900px) { [data-contact-grid] { grid-template-columns: 1fr !important; } [data-2col] { grid-template-columns: 1fr !important; } }`}</style>
    </>
  );
}

