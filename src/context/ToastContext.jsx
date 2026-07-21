import React, { createContext, useContext, useState, useCallback } from "react";
import { AlertTriangle, CheckCircle2, X } from "lucide-react";

const ToastContext = createContext(null);
export const useToast = () => useContext(ToastContext);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const push = useCallback((message, type = "success") => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, message, type }]);
    setTimeout(() => {
      setToasts((t) => t.filter((x) => x.id !== id));
    }, 4200);
  }, []);

  const dismiss = (id) => setToasts((t) => t.filter((x) => x.id !== id));

  return (
    <ToastContext.Provider value={push}>
      {children}
      <div style={{ position: "fixed", top: 18, right: 18, zIndex: 200, display: "flex", flexDirection: "column", gap: 10, maxWidth: "min(360px, 90vw)" }}>
        {toasts.map((t) => (
          <div
            key={t.id}
            className="lf-glass lf-reveal lf-visible"
            style={{
              borderRadius: 14,
              padding: "14px 16px",
              display: "flex",
              alignItems: "flex-start",
              gap: 10,
              borderLeft: `3px solid ${t.type === "error" ? "var(--vital)" : t.type === "info" ? "var(--plasma)" : "var(--bio)"}`,
              boxShadow: "0 12px 30px rgba(0,0,0,0.35)",
            }}
          >
            {t.type === "error" ? (
              <AlertTriangle size={18} color="var(--vital)" style={{ flexShrink: 0, marginTop: 2 }} />
            ) : (
              <CheckCircle2 size={18} color="var(--bio)" style={{ flexShrink: 0, marginTop: 2 }} />
            )}
            <p style={{ fontSize: 13.5, color: "var(--text-primary)", flex: 1, margin: 0, lineHeight: 1.45 }}>{t.message}</p>
            <button onClick={() => dismiss(t.id)} aria-label="Dismiss notification" style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)", padding: 2 }}>
              <X size={14} />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
