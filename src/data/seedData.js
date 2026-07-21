export const seedDonors = [
  { id: "d1", name: "Dr. Sarah Jenkins", age: 32, bloodGroup: "A+", city: "New York", phone: "+1 555-0192", totalDonations: 8 },
  { id: "d2", name: "Marcus Vance", age: 28, bloodGroup: "O-", city: "Chicago", phone: "+1 555-0144", totalDonations: 12 },
  { id: "d3", name: "Elena Rostova", age: 41, bloodGroup: "AB+", city: "Los Angeles", phone: "+1 555-0188", totalDonations: 5 },
  { id: "d4", name: "Rajesh Kumar", age: 35, bloodGroup: "B+", city: "Houston", phone: "+1 555-0173", totalDonations: 15 },
  { id: "d5", name: "Amara Okafor", age: 26, bloodGroup: "O+", city: "Chicago", phone: "+1 555-0121", totalDonations: 3 },
  { id: "d6", name: "Liam Chen", age: 45, bloodGroup: "B-", city: "New York", phone: "+1 555-0167", totalDonations: 21 },
];

export const seedRequests = [
  { id: "r1", patientName: "Arthur Pendelton", hospital: "St. Jude Memorial Hospital", bloodGroup: "O-", units: 3, urgency: "Urgent", city: "Chicago", phone: "+1 555-9011", date: "2026-07-20" },
  { id: "r2", patientName: "Maria Garcia", hospital: "City General Healthcare", bloodGroup: "AB-", units: 2, urgency: "Critical", city: "New York", phone: "+1 555-9022", date: "2026-07-19" },
  { id: "r3", patientName: "Noah Williams", hospital: "Lakeside Regional Medical", bloodGroup: "B+", units: 1, urgency: "Standard", city: "Houston", phone: "+1 555-9033", date: "2026-07-18" },
];

export const seedCamps = [
  { id: "c1", title: "Metro Civic Center Drive", organizer: "Red Cross & City Health Dept", location: "Main Auditorium, Downtown", date: "2026-08-15T09:00:00", seatsRemaining: 45, seatsTotal: 60 },
  { id: "c2", title: "University Campus Emergency Drive", organizer: "Student Medical Council", location: "Student Union Building, East Wing", date: "2026-08-28T10:00:00", seatsRemaining: 12, seatsTotal: 50 },
  { id: "c3", title: "Corporate Tech Park Drive", organizer: "LifeFlow Corporate Alliance", location: "Building 4 Atrium, Tech Hub", date: "2026-09-05T08:30:00", seatsRemaining: 80, seatsTotal: 100 },
];

export const seedInventory = [
  { group: "A+", units: 412 }, { group: "A-", units: 96 },
  { group: "B+", units: 290 }, { group: "B-", units: 41 },
  { group: "AB+", units: 58 }, { group: "AB-", units: 0 },
  { group: "O+", units: 337 }, { group: "O-", units: 14 },
];

export const seedUsers = [
  { id: "u1", name: "Dr. Sarah Jenkins", email: "sarah.jenkins@example.com", password: "Password123!", bloodGroup: "A+", avatar: "" },
];

export const seedFaqs = [
  { q: "Who is eligible to donate blood?", a: "Donors must be between 18 and 65 years old, weigh at least 50 kg (110 lbs), have normal pulse and hemoglobin levels, and be free from acute illnesses or transmissible infections at the time of donation." },
  { q: "How often can I donate blood?", a: "Healthy adults can donate whole blood every 56 days (8 weeks). Platelet donors can donate up to 24 times a year, while double red blood cell donations can be made every 112 days." },
  { q: "Does donating blood hurt?", a: "You'll feel a brief pinch when the sterile needle is inserted, but the donation itself is painless. Our phlebotomists are trained to keep the experience smooth and comfortable." },
  { q: "How long does a donation take?", a: "The actual collection takes only 8-10 minutes. Including check-in, screening, and recovery with refreshments, the full visit takes roughly 45 to 60 minutes." },
  { q: "How should I prepare before donating?", a: "Drink plenty of water, eat an iron-rich meal (avoid fatty foods), get a good night's sleep, and bring a valid photo ID to your appointment." },
  { q: "Is my data and donation history secure?", a: "Yes. All donor and patient records are encrypted end-to-end and only shared with verified partner hospitals during an active, consented match." },
];
