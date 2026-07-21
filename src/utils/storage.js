export const LS_KEYS = {
  DONORS: "lf2050_donors",
  REQUESTS: "lf2050_requests",
  CAMPS: "lf2050_camps",
  USERS: "lf2050_users",
  SESSION: "lf2050_session",
  MESSAGES: "lf2050_messages",
  THEME: "lf2050_theme",
};

export const readLS = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

export const writeLS = (key, value) => {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
};
