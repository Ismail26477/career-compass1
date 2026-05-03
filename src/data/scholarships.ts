export type Scholarship = {
  id: string; name: string; provider: string; amount: string; eligibility: string;
  deadlineDays: number; category: "State Govt" | "Central Govt" | "Private" | "Merit-Based";
};

export const scholarships: Scholarship[] = [
  { id: "1", name: "Mahadbt Open Merit Scholarship", provider: "Govt of Maharashtra", amount: "₹50,000/yr",
    eligibility: "Maharashtra domicile, 60%+ in 12th, family income < ₹8L", deadlineDays: 12, category: "State Govt" },
  { id: "2", name: "AICTE Pragati Scholarship for Girls", provider: "AICTE, Govt of India", amount: "₹30,000/yr",
    eligibility: "Girl students in AICTE-approved colleges, family income < ₹8L", deadlineDays: 5, category: "Central Govt" },
  { id: "3", name: "Reliance Foundation UG Scholarship", provider: "Reliance Foundation", amount: "₹2,00,000",
    eligibility: "Top performers in 12th boards, financial need", deadlineDays: 25, category: "Private" },
  { id: "4", name: "Aditya Birla Scholarship", provider: "Aditya Birla Group", amount: "₹1,75,000",
    eligibility: "Top JEE/MHT-CET rankers entering selected institutes", deadlineDays: 40, category: "Private" },
  { id: "5", name: "Inspire Scholarship (DST)", provider: "DST, Govt of India", amount: "₹80,000/yr",
    eligibility: "Top 1% in 12th boards opting for science streams", deadlineDays: 18, category: "Central Govt" },
  { id: "6", name: "PICT Merit-cum-Means Scholarship", provider: "PICT Pune", amount: "₹40,000/yr",
    eligibility: "Top 5% in entrance, family income < ₹6L", deadlineDays: 60, category: "Merit-Based" },
];
