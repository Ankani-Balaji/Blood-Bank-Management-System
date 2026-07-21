import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

export const VALID_ROUTES = new Set(["home", "about", "find-blood", "donor", "requests", "camps", "faq", "contact", "login", "register", "dashboard"]);

const RouteContext = createContext(null);
export const useNav = () => useContext(RouteContext);

export function RouteProvider({ children }) {
  const [route, setRoute] = useState(() => {
    const hash = window.location.hash.replace("#", "");
    return VALID_ROUTES.has(hash) ? hash : "home";
  });
  const [presetGroup, setPresetGroup] = useState(null);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace("#", "");
      setRoute(VALID_ROUTES.has(hash) ? hash : "home");
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const go = useCallback((id) => {
    if (!VALID_ROUTES.has(id)) id = "home";
    window.location.hash = id;
    setRoute(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const clearPreset = useCallback(() => setPresetGroup(null), []);

  return (
    <RouteContext.Provider value={{ route, go, presetGroup, setPresetGroup, clearPreset }}>
      {children}
    </RouteContext.Provider>
  );
}
