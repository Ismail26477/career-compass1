export type BlogPost = {
  id: string; slug: string; title: string; category: string; excerpt: string;
  content: string; author: string; authorInitials: string; date: string; readTime: string; gradient: string;
};

const longContent = (topic: string) => `
## Why this matters

Choosing the right college after 12th is one of the most important decisions of your life. ${topic} can dramatically shift your career trajectory if you understand the inside game.

Most students rely on hearsay, friends, or coaching agents — and end up either overpaying or compromising on placements.

> The best decisions are made with data, not drama. — CareerCompass team

## Key things to know

- Verify all college data from at least 2 official sources
- Compare placements over 3 years, not just the latest year
- Talk to current 3rd & 4th year students before committing
- Always check NBA accreditation per branch, not just NAAC for the college

## Common mistakes students make

1. Picking colleges only based on rank
2. Ignoring distance and hostel quality
3. Confusing average package with median
4. Underestimating scholarships available

## How CareerCompass helps

We sit with you for 45 minutes, understand your scores, interests, and budget, and walk you through a ranked, honest shortlist. No commissions. No agendas.

## Final thoughts

Don't rush. Don't panic. The right college is out there for you — and the right plan is one session away.
`;

export const blogPosts: BlogPost[] = [
  { id: "1", slug: "mht-cet-2026-strategy", title: "MHT-CET 2026: Smart Strategy to Crack 99 Percentile",
    category: "Exams", excerpt: "A no-nonsense roadmap to MHT-CET 2026 with weekly study plan, mock test schedule, and rapid revision tips.",
    content: longContent("MHT-CET strategy"),
    author: "Priya Sharma", authorInitials: "PS", date: "Apr 2026", readTime: "6 min read",
    gradient: "linear-gradient(135deg,#6C63FF,#00D4AA)" },
  { id: "2", slug: "scholarships-most-students-miss", title: "5 Scholarships Most Engineering Students Miss",
    category: "Scholarships", excerpt: "These hidden scholarships save students an average of ₹45,000/yr. Most students never even apply.",
    content: longContent("scholarships"),
    author: "Aarav Mehta", authorInitials: "AM", date: "Mar 2026", readTime: "5 min read",
    gradient: "linear-gradient(135deg,#FF6B6B,#6C63FF)" },
  { id: "3", slug: "cse-vs-aids-which-is-better", title: "CSE vs AI & Data Science — Which Should You Pick?",
    category: "Engineering", excerpt: "Both are hot, both pay well. Here's the real difference and how to decide based on your interests.",
    content: longContent("CSE vs AIDS"),
    author: "Karan Iyer", authorInitials: "KI", date: "Mar 2026", readTime: "7 min read",
    gradient: "linear-gradient(135deg,#00D4AA,#FF6B6B)" },
  { id: "4", slug: "cap-round-mistakes", title: "10 Mistakes Students Make in CAP Rounds",
    category: "Admission Tips", excerpt: "Avoiding these common CAP round mistakes can be the difference between your dream college and a regret.",
    content: longContent("CAP rounds"),
    author: "Neha Kulkarni", authorInitials: "NK", date: "Feb 2026", readTime: "6 min read",
    gradient: "linear-gradient(135deg,#6C63FF,#FF6B6B)" },
  { id: "5", slug: "after-12th-career-roadmap", title: "Career Roadmap After 12th Science (PCM)",
    category: "Career", excerpt: "Beyond engineering: a clear-eyed look at every major career path open to a 12th PCM student.",
    content: longContent("career options after PCM"),
    author: "Rohan Singh", authorInitials: "RS", date: "Feb 2026", readTime: "8 min read",
    gradient: "linear-gradient(135deg,#00D4AA,#6C63FF)" },
  { id: "6", slug: "private-vs-government-colleges", title: "Private vs Government Engineering Colleges in India",
    category: "Admission Tips", excerpt: "Fees, placements, faculty, brand value — a frank comparison to help you decide.",
    content: longContent("private vs government colleges"),
    author: "Sara Khan", authorInitials: "SK", date: "Jan 2026", readTime: "7 min read",
    gradient: "linear-gradient(135deg,#FF6B6B,#00D4AA)" },
];
