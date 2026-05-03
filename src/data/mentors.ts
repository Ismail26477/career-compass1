export type Mentor = {
  id: string; name: string; designation: string; experience: string; gradient: string; initials: string;
  bio: string; specs: string[];
};

export const mentors: Mentor[] = [
  { id: "1", name: "Priya Sharma", designation: "Ex-IIT Counselor", experience: "8 Years",
    gradient: "linear-gradient(135deg,#6C63FF,#00D4AA)", initials: "PS",
    bio: "8 years guiding 12th science students into top engineering colleges. Specializes in Maharashtra CAP rounds and JEE counseling.",
    specs: ["MHT-CET","CAP Rounds","JEE Counseling"] },
  { id: "2", name: "Aarav Mehta", designation: "IIT Bombay Alum", experience: "6 Years",
    gradient: "linear-gradient(135deg,#FF6B6B,#6C63FF)", initials: "AM",
    bio: "IIT Bombay graduate. Has personally counseled 1200+ students on CSE vs Core branches and product company prep.",
    specs: ["CSE Career","Product Companies","JEE Advanced"] },
  { id: "3", name: "Karan Iyer", designation: "Career Strategist", experience: "5 Years",
    gradient: "linear-gradient(135deg,#00D4AA,#FF6B6B)", initials: "KI",
    bio: "Specializes in career mapping for AI/Data Science aspirants. Helped 800+ students find scholarships.",
    specs: ["AI & Data Science","Scholarships","Stream Selection"] },
];
