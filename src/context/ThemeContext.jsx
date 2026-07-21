import React, { createContext, useContext, useState, useEffect } from "react";
import { LS_KEYS, readLS, writeLS } from "../utils/storage";

const ThemeContext = createContext(null);
export const useTheme = () => useContext(ThemeContext);

export function ThemeProvider({ children }) {
  const [dark, setDark] = useState(() => readLS(LS_KEYS.THEME, "dark") !== "light");

  useEffect(() => {
    writeLS(LS_KEYS.THEME, dark ? "dark" : "light");
  }, [dark]);

  const toggle = () => setDark((d) => !d);

  return (
    <ThemeContext.Provider value={{ dark, toggle }}>
      <div data-theme={dark ? "dark" : "light"} className="lf-root">
        {children}
      </div>
    </ThemeContext.Provider>
  );
}
