export type EventItem = {
  id: string; title: string; date: string; time: string; topic: string; targetDate: string;
};

const future = (days: number) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  d.setHours(11, 0, 0, 0);
  return d.toISOString();
};

export const events: EventItem[] = [
  { id: "1", title: "Choosing the Right Engineering Branch in 2026", date: "This Saturday",
    time: "11:00 AM IST", topic: "Live Q&A on CSE / Mech / AIDS / ENTC with industry experts", targetDate: future(5) },
  { id: "2", title: "MHT-CET Last-Minute Strategy Session", date: "Next Sunday",
    time: "5:00 PM IST", topic: "Smart shortcuts and revision plan for MHT-CET 2026", targetDate: future(12) },
  { id: "3", title: "Scholarship Hunt: Find Your ₹50K+ Scholarship", date: "Following Saturday",
    time: "11:00 AM IST", topic: "Hidden scholarships for Maharashtra & Karnataka students", targetDate: future(19) },
];
