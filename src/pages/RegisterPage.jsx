import React, { useState, useRef, useMemo } from "react";
import { Upload } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useNav } from "../context/RouteContext";
import { useToast } from "../context/ToastContext";
import { AuthShell, SocialButtons, PasswordInput } from "../components/AuthBits";
import { Field, inputStyle } from "../components/Field";
import { Btn } from "../components/Btn";

export function RegisterPage() {
  const { register } = useAuth();
  const { go } = useNav();
  const toast = useToast();
  const fileRef = useRef(null);
  const [avatar, setAvatar] = useState("");
  const [form, setForm] = useState({ name: "", email: "", bloodGroup: "", password: "", confirm: "" });
  const [terms, setTerms] = useState(false);
  const [errors, setErrors] = useState({});

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const strength = useMemo(() => {
    const val = form.password;
    let score = 0;
    if (val.length >= 8) score += 25;
    if (/[A-Z]/.test(val)) score += 25;
    if (/[0-9]/.test(val)) score += 25;
    if (/[^A-Za-z0-9]/.test(val)) score += 25;
    return score;
  }, [form.password]);

  const strengthMeta = strength === 0
    ? { label: "Enter a password", color: "var(--border-strong)" }
    : strength <= 50 ? { label: "Weak", color: "var(--vital)" }
    : strength <= 75 ? { label: "Moderate", color: "var(--amber)" }
    : { label: "Strong", color: "var(--bio)" };

  const onAvatarChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) { toast("Image file size must be smaller than 2MB.", "error"); return; }
    const reader = new FileReader();
    reader.onload = (ev) => setAvatar(ev.target.result);
    reader.readAsDataURL(file);
  };

  const submit = (e) => {
    e.preventDefault();
    const err = {};
    if (!form.name.trim() || form.name.trim().length < 3) err.name = "Full legal name must be at least 3 characters.";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) err.email = "Enter a valid email address.";
    if (!form.bloodGroup) err.bloodGroup = "Please select your blood group.";
    if (!form.password || form.password.length < 6) err.password = "Password must be at least 6 characters long.";
    if (form.password !== form.confirm) err.confirm = "Passwords do not match.";
    if (!terms) err.terms = "You must accept the terms of service.";
    setErrors(err);
    if (Object.keys(err).length) return;

    const result = register({ name: form.name.trim(), email: form.email.trim(), password: form.password, bloodGroup: form.bloodGroup, avatar });
    if (!result.ok) { toast(result.message, "error"); setErrors({ email: result.message }); return; }
    toast("Account created! Redirecting to your dashboard...");
    go("dashboard");
  };

  return (
    <AuthShell
      title="Create Your Account"
      sub="Register to track donations, requests, and camp reservations."
      footer={<>Already have an account? <a href="#login" onClick={(e) => { e.preventDefault(); go("login"); }} style={{ color: "var(--vital)", fontWeight: 600, textDecoration: "none" }}>Sign in</a></>}
    >
      <form onSubmit={submit} noValidate style={{ display: "grid", gap: 16 }}>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            style={{ width: 76, height: 76, borderRadius: "50%", border: "1px dashed var(--border-strong)", background: "var(--surface)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", overflow: "hidden" }}
          >
            {avatar ? <img src={avatar} alt="Avatar preview" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <Upload size={20} color="var(--text-muted)" />}
          </button>
          <input ref={fileRef} type="file" accept="image/*" onChange={onAvatarChange} style={{ display: "none" }} />
        </div>
        <Field label="Full Legal Name" error={errors.name}>
          <input value={form.name} onChange={update("name")} style={inputStyle(errors.name)} />
        </Field>
        <Field label="Email Address" error={errors.email}>
          <input type="email" value={form.email} onChange={update("email")} style={inputStyle(errors.email)} />
        </Field>
        <Field label="Blood Group" error={errors.bloodGroup}>
          <select value={form.bloodGroup} onChange={update("bloodGroup")} style={inputStyle(errors.bloodGroup)}>
            <option value="">Select Group</option>
            {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((g) => <option key={g} value={g}>{g}</option>)}
          </select>
        </Field>
        <Field label="Password" error={errors.password}>
          <PasswordInput value={form.password} onChange={update("password")} error={errors.password} />
          <div style={{ height: 4, borderRadius: 999, background: "var(--surface-strong)", marginTop: 8, overflow: "hidden" }}>
            <div style={{ width: `${strength}%`, height: "100%", background: strengthMeta.color, transition: "all 0.3s ease" }} />
          </div>
          <small style={{ color: strengthMeta.color, fontSize: 11.5, marginTop: 4, display: "block" }}>Password strength: {strengthMeta.label}</small>
        </Field>
        <Field label="Confirm Password" error={errors.confirm}>
          <PasswordInput value={form.confirm} onChange={update("confirm")} error={errors.confirm} />
        </Field>
        <label style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: 12.5, color: "var(--text-secondary)", cursor: "pointer" }}>
          <input type="checkbox" checked={terms} onChange={(e) => setTerms(e.target.checked)} style={{ marginTop: 2 }} />
          I agree to the terms of service and privacy policy.
        </label>
        {errors.terms && <small style={{ color: "var(--vital)", fontSize: 12, marginTop: -10 }}>{errors.terms}</small>}
        <Btn type="submit" variant="primary" full style={{ padding: 14 }}>Create Account</Btn>
        <div style={{ display: "flex", alignItems: "center", gap: 10, color: "var(--text-muted)", fontSize: 12 }}>
          <div style={{ flex: 1, height: 1, background: "var(--border)" }} /> or continue with <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
        </div>
        <SocialButtons />
      </form>
    </AuthShell>
  );
}

