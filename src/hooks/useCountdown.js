import { useState, useEffect } from "react";

export function useCountdown(targetIso) {
  const [left, setLeft] = useState(() => Math.max(0, new Date(targetIso).getTime() - Date.now()));
  useEffect(() => {
    const id = setInterval(() => setLeft(Math.max(0, new Date(targetIso).getTime() - Date.now())), 1000);
    return () => clearInterval(id);
  }, [targetIso]);
  const days = Math.floor(left / 86400000);
  const hours = Math.floor((left % 86400000) / 3600000);
  const minutes = Math.floor((left % 3600000) / 60000);
  const seconds = Math.floor((left % 60000) / 1000);
  return { left, days, hours, minutes, seconds };
}
