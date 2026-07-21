import React, { useState, useEffect } from "react";
import { Droplet, Sun, Moon, Menu, X, User, LogOut } from "lucide-react";
import { useNav } from "../context/RouteContext";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import { Btn } from "./Btn";

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "find-blood", label: "Find Blood" },
  { id: "donor", label: "Become Donor" },
  { id: "requests", label: "Requests" },
  { id: "camps", label: "Camps" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const { route, go } = useNav();
  const { dark, toggle } = useTheme();
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [route]);

  const handleNav = (id) => (e) => { e.preventDefault(); go(id); };

  return (
    <header
      className="lf-glass"
      style={{
        position: "sticky", top: 0, zIndex: 100,
        borderLeft: "none", borderRight: "none", borderTop: "none",
        background: scrolled ? "var(--bg-elev)" : "transparent",
        borderBottomColor: scrolled ? "var(--border)" : "transparent",
        backdropFilter: scrolled ? "blur(18px)" : "none",
        transition: "background 0.3s ease, border-color 0.3s ease",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "14px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
        <a href="#home" onClick={handleNav("home")} className="lf-display" style={{ display: "flex", alignItems: "center", gap: 9, fontWeight: 700, fontSize: 20, color: "var(--text-primary)", textDecoration: "none", flexShrink: 0 }}>
          <span style={{ position: "relative", display: "inline-flex" }}>
            <Droplet size={24} color="var(--vital)" fill="var(--vital)" className="lf-heartbeat-icon" />
          </span>
          LifeFlow<span style={{ color: "var(--bio)" }}>.</span>
        </a>

        <nav className="lf-scrollbar" style={{ display: "none" }} data-desktop-nav>
          <ul style={{ display: "flex", listStyle: "none", gap: 4, margin: 0, padding: 0 }}>
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={handleNav(l.id)}
                  style={{
                    display: "block", padding: "9px 13px", borderRadius: 999, fontSize: 13.5, fontWeight: 500,
                    color: route === l.id ? "var(--bg)" : "var(--text-secondary)",
                    background: route === l.id ? "var(--bio)" : "transparent",
                    textDecoration: "none", whiteSpace: "nowrap", transition: "all 0.2s ease",
                  }}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
          <button
            onClick={toggle}
            aria-label="Toggle color theme"
            style={{ width: 38, height: 38, borderRadius: 999, border: "1px solid var(--border)", background: "var(--surface)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "var(--text-primary)" }}
          >
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <div style={{ display: "none" }} data-desktop-auth>
            {user ? (
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <button onClick={() => go("dashboard")} style={{ display: "flex", alignItems: "center", gap: 8, background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 999, padding: "6px 14px 6px 6px", cursor: "pointer", color: "var(--text-primary)" }}>
                  <span style={{ width: 26, height: 26, borderRadius: "50%", background: "var(--vital-soft)", color: "var(--vital)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, overflow: "hidden" }}>
                    {user.avatar ? <img src={user.avatar} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : user.name.charAt(0)}
                  </span>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>{user.name.split(" ")[0]}</span>
                </button>
              </div>
            ) : (
              <div style={{ display: "flex", gap: 8 }}>
                <Btn variant="ghost" onClick={() => go("login")} style={{ padding: "10px 16px" }}>Login</Btn>
                <Btn variant="primary" onClick={() => go("register")} style={{ padding: "10px 16px" }}>Register</Btn>
              </div>
            )}
          </div>

          <button
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            style={{ width: 38, height: 38, display: "flex", alignItems: "center", justifyContent: "center", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 10, cursor: "pointer", color: "var(--text-primary)" }}
            data-hamburger
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lf-glass" style={{ borderLeft: "none", borderRight: "none", padding: "10px 20px 20px" }} data-mobile-menu>
          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 2 }}>
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} onClick={handleNav(l.id)} style={{ display: "block", padding: "12px 10px", borderRadius: 10, color: route === l.id ? "var(--vital)" : "var(--text-primary)", textDecoration: "none", fontWeight: 500, background: route === l.id ? "var(--vital-soft)" : "transparent" }}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
            {user ? (
              <>
                <Btn full variant="ghost" icon={User} onClick={() => go("dashboard")}>Profile</Btn>
                <Btn full variant="danger" icon={LogOut} onClick={logout}>Logout</Btn>
              </>
            ) : (
              <>
                <Btn full variant="ghost" onClick={() => go("login")}>Login</Btn>
                <Btn full variant="primary" onClick={() => go("register")}>Register</Btn>
              </>
            )}
          </div>
        </div>
      )}

      <style>{`
        @media (min-width: 920px) {
          [data-desktop-nav] { display: block !important; }
          [data-desktop-auth] { display: block !important; }
          [data-hamburger] { display: none !important; }
        }
      `}</style>
    </header>
  );
}
