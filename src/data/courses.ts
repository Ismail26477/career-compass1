export type Course = {
  id: string; name: string; stream: string; duration: string;
  avgFees: string; avgPackage: string; scope: string[];
  description: string; colleges: string[]; topCompanies: string[];
};

export const courses: Course[] = [
  { id: "cse", name: "Computer Science Engineering", stream: "CSE", duration: "4 Years", avgFees: "₹1.2L–1.5L/yr", avgPackage: "₹8.5 LPA", scope: ["Software Dev","Cloud","AI/ML","Cybersecurity"],
    description: "CSE is the most sought-after engineering branch covering programming, algorithms, systems, and modern AI. Graduates work across software, finance, research, and product companies.",
    colleges: ["PICT Pune","COEP Pune","VJTI Mumbai","MIT AOE Pune"],
    topCompanies: ["Google","Microsoft","Amazon","Meta","TCS","Infosys"] },
  { id: "mech", name: "Mechanical Engineering", stream: "Mech", duration: "4 Years", avgFees: "₹90K–1.2L/yr", avgPackage: "₹5.8 LPA", scope: ["Automotive","Manufacturing","Design","Core"],
    description: "Mechanical Engineering is the broadest core branch. It opens doors to automotive, aerospace, manufacturing, robotics, and increasingly AI-driven design industries.",
    colleges: ["VJTI Mumbai","COEP Pune","MIT AOE Pune"],
    topCompanies: ["Bajaj","Tata Motors","Mahindra","L&T","Bosch","Cummins"] },
  { id: "civil", name: "Civil Engineering", stream: "Civil", duration: "4 Years", avgFees: "₹85K–1.1L/yr", avgPackage: "₹5.2 LPA", scope: ["Construction","Smart Cities","Infra","Govt Jobs"],
    description: "Civil Engineering is the backbone of infrastructure. With India's huge infra push, civil engineers find roles in construction, urban planning, and public works.",
    colleges: ["VJTI Mumbai","COEP Pune","MIT AOE Pune"],
    topCompanies: ["L&T","Shapoorji","Tata Projects","DLF","Afcons","HCC"] },
  { id: "it", name: "Information Technology", stream: "IT", duration: "4 Years", avgFees: "₹1.2L–1.4L/yr", avgPackage: "₹7.8 LPA", scope: ["Web Dev","Networks","DevOps","Cloud"],
    description: "IT focuses on software, web technologies, networks and information systems. Graduates have nearly the same opportunities as CSE in IT services and product companies.",
    colleges: ["PICT Pune","VJTI Mumbai"],
    topCompanies: ["TCS","Infosys","Accenture","Cognizant","Wipro","Capgemini"] },
  { id: "entc", name: "Electronics & Telecommunication", stream: "ENTC", duration: "4 Years", avgFees: "₹1L–1.3L/yr", avgPackage: "₹6.8 LPA", scope: ["Embedded","VLSI","Telecom","Software"],
    description: "ENTC covers electronics, signal processing, telecom and embedded systems. With India's chip & 5G push, this branch is rapidly gaining importance again.",
    colleges: ["PICT Pune","COEP Pune"],
    topCompanies: ["Qualcomm","Intel","Samsung","Bosch","Honeywell","Reliance Jio"] },
  { id: "ee", name: "Electrical Engineering", stream: "EE", duration: "4 Years", avgFees: "₹95K–1.2L/yr", avgPackage: "₹6.2 LPA", scope: ["Power","Renewable","Embedded","Core"],
    description: "Electrical Engineering powers everything from EVs to renewable energy plants. Strong demand in core sectors, PSUs, and EV startups.",
    colleges: ["COEP Pune","VJTI Mumbai"],
    topCompanies: ["Siemens","ABB","Tata Power","NTPC","Ola Electric","Schneider"] },
  { id: "aids", name: "AI & Data Science", stream: "AIDS", duration: "4 Years", avgFees: "₹1.4L–1.7L/yr", avgPackage: "₹9.2 LPA", scope: ["AI/ML","Data Science","Analytics","Research"],
    description: "AI & Data Science is the hottest new-age branch combining math, programming, and machine learning to solve real-world problems with data.",
    colleges: ["MIT AOE Pune","PICT Pune"],
    topCompanies: ["Google","Microsoft","Fractal","Mu Sigma","Tiger Analytics","Amazon"] },
];
