export type College = {
  id: string; slug: string; name: string; location: string; city: string; state: string;
  established: number; naacGrade: string; ranking: string; affiliation: string;
  approvals: string[]; heroGradient: string; initials: string;
  fees: { min: number; max: number; yearWise: number[] };
  courses: { name: string; duration: string; intake: number; fees: number; eligibility: string; scope: string }[];
  placement: { percentage: number; avgPackage: number; highestPackage: number; yearWise: { year: number; percentage: number }[]; topRecruiters: string[] };
  facilities: { icon: string; name: string; desc: string }[];
  admissionProcess: { title: string; desc: string }[];
  reviews: { rating: number; count: number };
  tags: string[];
  isVerified: boolean; isFeatured: boolean; collegeOfMonth: boolean; scholarship: boolean;
  about: string;
  scoreFees: number; scoreFaculty: number; scoreFacilities: number; scoreIndustry: number;
  difficulty: string; nbaAccredited: boolean; facilitiesRating: number;
};

const baseFacilities = [
  { icon: "📚", name: "Library", desc: "100K+ books and digital resources" },
  { icon: "🔬", name: "Modern Labs", desc: "State-of-the-art research labs" },
  { icon: "🏠", name: "Hostel", desc: "Separate boys/girls hostel facilities" },
  { icon: "⚽", name: "Sports", desc: "Football, cricket, indoor games" },
  { icon: "☕", name: "Cafeteria", desc: "Hygienic and affordable canteen" },
  { icon: "📶", name: "WiFi Campus", desc: "High speed internet across campus" },
];

const baseAdmission = [
  { title: "Register for MHT-CET / JEE", desc: "Complete the entrance exam registration on time." },
  { title: "Check College Cutoffs", desc: "Compare your percentile with previous year cutoffs." },
  { title: "Fill the CAP Form", desc: "Submit your centralized admission process form." },
  { title: "Document Verification", desc: "Visit the verification center with required docs." },
  { title: "Fee Payment & Confirmation", desc: "Pay fees and confirm your seat." },
];

export const colleges: College[] = [
  {
    id: "1", slug: "pict-pune", name: "PICT Pune", initials: "PP",
    location: "Dhankawadi, Pune", city: "Pune", state: "Maharashtra",
    established: 1983, naacGrade: "A+", ranking: "#3 Maharashtra", affiliation: "SPPU",
    approvals: ["AICTE", "DTE", "NBA"],
    heroGradient: "linear-gradient(135deg,#6C63FF 0%,#00D4AA 100%)",
    fees: { min: 110000, max: 150000, yearWise: [120000, 122000, 125000, 128000] },
    courses: [
      { name: "Computer Engineering", duration: "4 Years", intake: 240, fees: 125000, eligibility: "12th PCM 50%+", scope: "Software, AI, Cloud" },
      { name: "Information Technology", duration: "4 Years", intake: 120, fees: 125000, eligibility: "12th PCM 50%+", scope: "Web, Networks" },
      { name: "ENTC", duration: "4 Years", intake: 120, fees: 122000, eligibility: "12th PCM 50%+", scope: "Embedded, Telecom" },
    ],
    placement: {
      percentage: 96, avgPackage: 8.5, highestPackage: 52,
      yearWise: [{year: 2021, percentage: 88}, {year: 2022, percentage: 92}, {year: 2023, percentage: 94}, {year: 2024, percentage: 96}],
      topRecruiters: ["Microsoft","Google","Amazon","TCS","Infosys","Goldman Sachs"],
    },
    facilities: baseFacilities, admissionProcess: baseAdmission,
    reviews: { rating: 4.7, count: 1240 },
    tags: ["Top Placement","Best CSE","Premium"],
    isVerified: true, isFeatured: true, collegeOfMonth: true, scholarship: true,
    about: "PICT (Pune Institute of Computer Technology) is one of Maharashtra's most respected engineering institutes, especially renowned for computer science and IT programs. Established in 1983, it is affiliated to SPPU and approved by AICTE.\n\nWith strong industry connect, an active placement cell, and modern infrastructure, PICT consistently produces top engineering talent placed at companies like Microsoft, Google, and Amazon.",
    scoreFees: 7, scoreFaculty: 9, scoreFacilities: 8, scoreIndustry: 10,
    difficulty: "High", nbaAccredited: true, facilitiesRating: 4.5,
  },
  {
    id: "2", slug: "vjti-mumbai", name: "VJTI Mumbai", initials: "VJ",
    location: "Matunga, Mumbai", city: "Mumbai", state: "Maharashtra",
    established: 1887, naacGrade: "A", ranking: "#2 Maharashtra", affiliation: "Autonomous",
    approvals: ["AICTE", "UGC", "NBA"],
    heroGradient: "linear-gradient(135deg,#FF6B6B 0%,#6C63FF 100%)",
    fees: { min: 80000, max: 110000, yearWise: [85000, 88000, 92000, 95000] },
    courses: [
      { name: "Computer Engineering", duration: "4 Years", intake: 180, fees: 92000, eligibility: "JEE/MHT-CET", scope: "Software, Research" },
      { name: "Mechanical Engineering", duration: "4 Years", intake: 120, fees: 88000, eligibility: "JEE/MHT-CET", scope: "Automotive, Manufacturing" },
      { name: "Civil Engineering", duration: "4 Years", intake: 120, fees: 88000, eligibility: "JEE/MHT-CET", scope: "Construction, Infra" },
    ],
    placement: {
      percentage: 94, avgPackage: 9.2, highestPackage: 48,
      yearWise: [{year: 2021, percentage: 86}, {year: 2022, percentage: 90}, {year: 2023, percentage: 92}, {year: 2024, percentage: 94}],
      topRecruiters: ["Microsoft","JP Morgan","L&T","Tata Motors","Accenture","Deloitte"],
    },
    facilities: baseFacilities, admissionProcess: baseAdmission,
    reviews: { rating: 4.6, count: 1820 },
    tags: ["Heritage","Affordable","Top Placement"],
    isVerified: true, isFeatured: true, collegeOfMonth: false, scholarship: true,
    about: "Veermata Jijabai Technological Institute (VJTI), founded in 1887, is one of India's oldest and most prestigious engineering institutes. Located in Mumbai, VJTI offers a wide range of UG and PG programs across disciplines.\n\nWith a strong alumni network across global tech and core industries, VJTI is known for its rigorous academics and excellent placement record.",
    scoreFees: 9, scoreFaculty: 9, scoreFacilities: 8, scoreIndustry: 9,
    difficulty: "Very High", nbaAccredited: true, facilitiesRating: 4.4,
  },
  {
    id: "3", slug: "coep-pune", name: "COEP Pune", initials: "CP",
    location: "Shivajinagar, Pune", city: "Pune", state: "Maharashtra",
    established: 1854, naacGrade: "A", ranking: "#1 Maharashtra", affiliation: "Autonomous",
    approvals: ["AICTE", "UGC", "NBA"],
    heroGradient: "linear-gradient(135deg,#00D4AA 0%,#6C63FF 100%)",
    fees: { min: 90000, max: 120000, yearWise: [95000, 98000, 100000, 102000] },
    courses: [
      { name: "Computer Engineering", duration: "4 Years", intake: 180, fees: 100000, eligibility: "JEE/MHT-CET", scope: "Software, Research" },
      { name: "Electrical Engineering", duration: "4 Years", intake: 120, fees: 98000, eligibility: "JEE/MHT-CET", scope: "Power, Embedded" },
      { name: "Mechanical Engineering", duration: "4 Years", intake: 180, fees: 98000, eligibility: "JEE/MHT-CET", scope: "Manufacturing, Auto" },
    ],
    placement: {
      percentage: 92, avgPackage: 10.2, highestPackage: 60,
      yearWise: [{year: 2021, percentage: 84}, {year: 2022, percentage: 88}, {year: 2023, percentage: 90}, {year: 2024, percentage: 92}],
      topRecruiters: ["Google","Amazon","Microsoft","Bajaj","Mahindra","Goldman Sachs"],
    },
    facilities: baseFacilities, admissionProcess: baseAdmission,
    reviews: { rating: 4.8, count: 2410 },
    tags: ["Heritage","Top Ranked","Premium"],
    isVerified: true, isFeatured: true, collegeOfMonth: false, scholarship: true,
    about: "College of Engineering Pune (COEP) is the third-oldest engineering institute in Asia, founded in 1854. With a glorious legacy and outstanding alumni, COEP is the top engineering destination in Maharashtra.\n\nStudents enjoy world-class faculty, vibrant campus life, and unmatched industry exposure.",
    scoreFees: 8, scoreFaculty: 10, scoreFacilities: 9, scoreIndustry: 10,
    difficulty: "Very High", nbaAccredited: true, facilitiesRating: 4.7,
  },
  {
    id: "4", slug: "mit-aoe-pune", name: "MIT AOE Pune", initials: "MA",
    location: "Alandi, Pune", city: "Pune", state: "Maharashtra",
    established: 1983, naacGrade: "A", ranking: "#7 Maharashtra", affiliation: "SPPU",
    approvals: ["AICTE", "DTE"],
    heroGradient: "linear-gradient(135deg,#FF6B6B 0%,#00D4AA 100%)",
    fees: { min: 130000, max: 175000, yearWise: [140000, 145000, 150000, 155000] },
    courses: [
      { name: "Computer Engineering", duration: "4 Years", intake: 240, fees: 150000, eligibility: "12th PCM 50%+", scope: "Software, AI" },
      { name: "AI & Data Science", duration: "4 Years", intake: 120, fees: 155000, eligibility: "12th PCM 50%+", scope: "ML, Data Analytics" },
      { name: "Civil Engineering", duration: "4 Years", intake: 120, fees: 145000, eligibility: "12th PCM 50%+", scope: "Construction, Smart Cities" },
    ],
    placement: {
      percentage: 82, avgPackage: 6.4, highestPackage: 24,
      yearWise: [{year: 2021, percentage: 72}, {year: 2022, percentage: 76}, {year: 2023, percentage: 80}, {year: 2024, percentage: 82}],
      topRecruiters: ["TCS","Infosys","Wipro","Capgemini","Tech Mahindra","Cognizant"],
    },
    facilities: baseFacilities, admissionProcess: baseAdmission,
    reviews: { rating: 4.3, count: 940 },
    tags: ["Modern Campus","Industry Connect"],
    isVerified: true, isFeatured: true, collegeOfMonth: false, scholarship: true,
    about: "MIT Academy of Engineering, Alandi is a private engineering institute under the MIT Group. Known for its sprawling green campus and modern facilities, MIT AOE focuses on industry-ready engineering education.\n\nWith strong AI/Data Science programs and growing placements, it is a popular choice for students looking for a private engineering college in Pune.",
    scoreFees: 6, scoreFaculty: 8, scoreFacilities: 9, scoreIndustry: 7,
    difficulty: "Medium", nbaAccredited: false, facilitiesRating: 4.5,
  },
];

export const findCollege = (slugOrId: string) =>
  colleges.find(c => c.slug === slugOrId || c.id === slugOrId);
