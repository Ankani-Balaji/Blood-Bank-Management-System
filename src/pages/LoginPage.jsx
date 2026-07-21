import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNav } from "../context/RouteContext";
import { useToast } from "../context/ToastContext";
import { AuthShell, SocialButtons, PasswordInput } from "../components/AuthBits";
import { Field, inputStyle } from "../components/Field";
import { Btn } from "../components/Btn";

export function LoginPage() {
  const { login } = useAuth();
  const { go } = useNav();
  const toast = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState({});

  const submit = (e) => {
    e.preventDefault();
    const err = {};
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) err.email = "Please enter a valid email address.";
    if (!password) err.password = "Password is required.";
    setErrors(err);
    if (Object.keys(err).length) return;

    const result = login(email.trim(), password);
    if (result.ok) {
      toast(`Welcome back, ${result.user.name}!`);
      go("dashboard");
    } else {
      toast("Invalid email or password credentials.", "error");
    }
  };

  return (
    <AuthShell
      title="Welcome Back"
      sub="Sign in to manage your donor profile and requests."
      footer={<>Don't have an account? <a href="#register" onClick={(e) => { e.preventDefault(); go("register"); }} style={{ color: "var(--vital)", fontWeight: 600, textDecoration: "none" }}>Register</a></>}
    >
      <form onSubmit={submit} noValidate style={{ display: "grid", gap: 16 }}>
        <div className="lf-mono" style={{ fontSize: 11.5, background: "var(--bio-soft)", color: "var(--bio)", borderRadius: 10, padding: "9px 12px", lineHeight: 1.5 }}>
          Demo account &mdash; sarah.jenkins@example.com / Password123!
        </div>
        <Field label="Email Address" error={errors.email}>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} style={inputStyle(errors.email)} />
        </Field>
        <Field label="Password" error={errors.password}>
          <PasswordInput value={password} onChange={(e) => setPassword(e.target.value)} error={errors.password} />
        </Field>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 13 }}>
          <label style={{ display: "flex", alignItems: "center", gap: 7, color: "var(--text-secondary)", cursor: "pointer" }}>
            <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} /> Remember me
          </label>
          <a href="#forgot" onClick={(e) => { e.preventDefault(); toast("Password reset link sent to your registered email.", "info"); }} style={{ color: "var(--bio)", textDecoration: "none" }}>Forgot password?</a>
        </div>
        <Btn type="submit" variant="primary" full style={{ padding: 14 }}>Sign In</Btn>
        <div style={{ display: "flex", alignItems: "center", gap: 10, color: "var(--text-muted)", fontSize: 12 }}>
          <div style={{ flex: 1, height: 1, background: "var(--border)" }} /> or continue with <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
        </div>
        <SocialButtons />
      </form>
    </AuthShell>
  );
}

