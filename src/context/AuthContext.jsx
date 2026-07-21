import React, { createContext, useContext, useState, useEffect } from "react";
import { LS_KEYS, readLS, writeLS } from "../utils/storage";
import { seedUsers } from "../data/seedData";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => readLS(LS_KEYS.USERS, seedUsers));
  const [user, setUser] = useState(() => readLS(LS_KEYS.SESSION, null));

  useEffect(() => writeLS(LS_KEYS.USERS, users), [users]);
  useEffect(() => {
    if (user) writeLS(LS_KEYS.SESSION, user);
    else localStorage.removeItem(LS_KEYS.SESSION);
  }, [user]);

  const login = (email, password) => {
    const match = users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!match) return { ok: false };
    const session = { id: match.id, name: match.name, email: match.email, bloodGroup: match.bloodGroup, avatar: match.avatar };
    setUser(session);
    return { ok: true, user: session };
  };

  const register = ({ name, email, password, bloodGroup, avatar }) => {
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      return { ok: false, message: "An account with this email address already exists." };
    }
    const newUser = { id: "u_" + Date.now(), name, email, password, bloodGroup, avatar: avatar || "" };
    setUsers((u) => [...u, newUser]);
    const session = { id: newUser.id, name: newUser.name, email: newUser.email, bloodGroup: newUser.bloodGroup, avatar: newUser.avatar };
    setUser(session);
    return { ok: true, user: session };
  };

  const logout = () => setUser(null);

  return <AuthContext.Provider value={{ user, login, register, logout }}>{children}</AuthContext.Provider>;
}
