import React, { useState } from "react";
import { Droplet, Eye as EyeIcon, EyeOff } from "lucide-react";
import { useToast } from "../context/ToastContext";
import { Reveal } from "./Reveal";
import { inputStyle } from "./Field";

export function AuthShell({ title, sub, children, footer }) {
  return (
    <section style={{ maxWidth: 460, margin: "0 auto", padding: "70px 20px 100px" }}>
      <Reveal style={{ textAlign: "center", marginBottom: 28 }}>
        <div className="lf-glass" style={{ width: 56, height: 56, borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 18px", boxShadow: "var(--shadow-glow)" }}>
          <Droplet size={26} color="var(--vital)" fill="var(--vital)" />
        </div>
        <h1 className="lf-display" style={{ fontSize: 26, fontWeight: 700, marginBottom: 8 }}>{title}</h1>
        <p style={{ color: "var(--text-secondary)", fontSize: 14 }}>{sub}</p>
      </Reveal>
      <Reveal delay={100} className="lf-glass" style={{ borderRadius: 22, padding: "32px 28px" }}>
        {children}
      </Reveal>
      {footer && <div style={{ textAlign: "center", marginTop: 20, fontSize: 13.5, color: "var(--text-secondary)" }}>{footer}</div>}
    </section>
  );
}

export function SocialButtons() {
  const toast = useToast();
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
      <button type="button" onClick={() => toast("Connecting to Google OAuth...", "info")} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, padding: 12, borderRadius: 12, border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-primary)", cursor: "pointer", fontSize: 13.5, fontWeight: 600 }}>
        Google
      </button>
      <button type="button" onClick={() => toast("Connecting to Apple ID...", "info")} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, padding: 12, borderRadius: 12, border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-primary)", cursor: "pointer", fontSize: 13.5, fontWeight: 600 }}>
        Apple
      </button>
    </div>
  );
}

export function PasswordInput({ value, onChange, placeholder, error }) {
  const [show, setShow] = useState(false);
  return (
    <div style={{ position: "relative" }}>
      <input type={show ? "text" : "password"} value={value} onChange={onChange} placeholder={placeholder} style={{ ...inputStyle(error), paddingRight: 44 }} />
      <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)" }}>
        {show ? <EyeOff size={16} /> : <EyeIcon size={16} />}
      </button>
    </div>
  );
}

