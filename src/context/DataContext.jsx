import React, { createContext, useContext, useState, useEffect } from "react";
import { LS_KEYS, readLS, writeLS } from "../utils/storage";
import { seedDonors, seedRequests, seedCamps, seedInventory } from "../data/seedData";

const DataContext = createContext(null);
export const useData = () => useContext(DataContext);

export function DataProvider({ children }) {
  const [donors, setDonors] = useState(() => readLS(LS_KEYS.DONORS, seedDonors));
  const [requests, setRequests] = useState(() => readLS(LS_KEYS.REQUESTS, seedRequests));
  const [camps, setCamps] = useState(() => readLS(LS_KEYS.CAMPS, seedCamps));
  const [messages, setMessages] = useState(() => readLS(LS_KEYS.MESSAGES, []));
  const [inventory] = useState(seedInventory);

  useEffect(() => writeLS(LS_KEYS.DONORS, donors), [donors]);
  useEffect(() => writeLS(LS_KEYS.REQUESTS, requests), [requests]);
  useEffect(() => writeLS(LS_KEYS.CAMPS, camps), [camps]);
  useEffect(() => writeLS(LS_KEYS.MESSAGES, messages), [messages]);

  const addDonor = (donor) => setDonors((d) => [donor, ...d]);
  const addRequest = (req) => setRequests((r) => [req, ...r]);
  const addMessage = (msg) => setMessages((m) => [msg, ...m]);
  const reserveSeat = (id) => setCamps((cs) => cs.map((c) => (c.id === id && c.seatsRemaining > 0 ? { ...c, seatsRemaining: c.seatsRemaining - 1 } : c)));

  const value = { donors, requests, camps, messages, inventory, addDonor, addRequest, addMessage, reserveSeat };
  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}
