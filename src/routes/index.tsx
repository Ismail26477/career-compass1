import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useMemo } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import {
  ArrowRight, Search, Sparkles, Calendar, Star, Check, ChevronDown,
  Scale, UserCheck, ShieldCheck, Smartphone, Zap, Wallet, Play, X
} from "lucide-react";
import { colleges } from "@/data/colleges";
import { courses } from "@/data/courses";
import { testimonials } from "@/data/testimonials";
import { events } from "@/data/events";
import { blogPosts } from "@/data/blogPosts";
import { mentors } from "@/data/mentors";
import CollegeCard from "@/components/CollegeCard";
import Marquee from "@/components/Marquee";
import LeadCaptureModal from "@/components/LeadCaptureModal";
import Countdown from "@/components/Countdown";
import { useCounterAnimation } from "@/hooks/useCounterAnimation";
import { toast } from "sonner";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CareerCompass — Find Your Dream Engineering College" },
      { name: "description", content: "Compare 100+ engineering colleges, get expert career guidance, find hidden scholarships. Trusted by 5,000+ Indian students." },
      { property: "og:title", content: "CareerCompass — Career Consulting for 12th Science Students" },
      { property: "og:description", content: "Find your perfect engineering college in 30 seconds. Book a 1-on-1 session today." },
    ],
  }),
  component: Home,
});

const heroSlides = [
  { h: "Find Your Dream Engineering College", s: "Compare 100+ colleges in seconds. Make the right choice.",
    card: { title: "Your Top Match", body: "PICT Pune — CSE — ₹1.2L/yr — 94% Placement" } },
  { h: "Confused Between Colleges? We Help.", s: "Expert 1-on-1 guidance for your future, not just a list.",
    card: { title: "Why Students Trust Us", body: "5000+ guided • 98% satisfaction • ₹0 hidden fees" } },
  { h: "Book a Session. Change Your Life.", s: "Join 5000+ students who made the right choice with CareerCompass.",
    card: { title: "Next Available Slot", body: "Tomorrow 11:00 AM • ₹499 only" } },
  { h: "Scholarships You Never Knew Existed", s: "Our experts find hidden scholarships that match your profile.",
    card: { title: "Avg Found", body: "₹45,000 • 200+ scholarship database" } },
];

function Stat({ end, suffix = "", label }: { end: number; suffix?: string; label: string }) {
  const { ref, value } = useCounterAnimation(end);
  return (
    <div className="text-center">
      <div className="font-stat text-4xl sm:text-5xl text-gradient">
        <span ref={ref}>{value.toLocaleString()}</span>{suffix}
      </div>
      <div className="text-xs sm:text-sm text-muted-text mt-1 uppercase tracking-wider">{label}</div>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden noise">
      <div className="absolute inset-0 gradient-mesh opacity-80" />
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-violet/30 blob blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/20 blob blur-3xl" />

      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        autoplay={{ delay: 5500, disableOnInteraction: false }}
        loop pagination={{ clickable: true }} navigation
        className="relative h-[100svh] w-full hero-swiper"
      >
        {heroSlides.map((slide, i) => (
          <SwiperSlide key={i}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 h-full flex items-center pt-16 pb-24">
              <div className="grid lg:grid-cols-2 gap-10 items-center w-full">
                <div>
                  <motion.div
                    key={`badge-${i}`}
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="inline-flex items-center gap-2 glass px-4 py-1.5 rounded-full text-xs text-secondary font-semibold mb-5"
                  >
                    <Sparkles size={14}/> India's #1 Career Compass for 12th Science
                  </motion.div>
                  <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight">
                    {slide.h.split(" ").map((w, j) => (
                      <motion.span
                        key={`${i}-${j}`}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 + j * 0.06 }}
                        className="inline-block mr-[0.25em]"
                      >
                        {j === slide.h.split(" ").length - 2 ? (
                          <span className="text-gradient">{w}</span>
                        ) : w}
                      </motion.span>
                    ))}
                  </h1>
                  <motion.p
                    key={`s-${i}`}
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
                    className="mt-5 text-base sm:text-lg text-muted-text max-w-xl"
                  >
                    {slide.s}
                  </motion.p>
                  <motion.div
                    key={`b-${i}`}
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85 }}
                    className="mt-7 flex flex-wrap gap-3"
                  >
                    <Link to="/colleges" className="bg-coral hover:opacity-90 text-white font-semibold px-6 py-3.5 rounded-full inline-flex items-center gap-2 neon-glow-coral min-h-[48px]">
                      Explore Colleges <ArrowRight size={18}/>
                    </Link>
                    <Link to="/book" className="border border-white/20 hover:border-violet hover:bg-violet/10 font-semibold px-6 py-3.5 rounded-full inline-flex items-center gap-2 min-h-[48px]">
                      Book Free Session
                    </Link>
                  </motion.div>
                </div>
                <motion.div
                  key={`c-${i}`}
                  initial={{ opacity: 0, scale: 0.92, rotate: -3 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ delay: 0.5, type: "spring", damping: 18 }}
                  className="glass rounded-3xl p-6 sm:p-8 max-w-md justify-self-center lg:justify-self-end float relative neon-glow"
                >
                  <div className="absolute -top-4 -right-4 bg-coral text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">Live</div>
                  <div className="text-xs text-muted-text uppercase tracking-wider">{slide.card.title}</div>
                  <div className="font-display text-2xl font-bold mt-2">{slide.card.body}</div>
                  <div className="mt-5 grid grid-cols-3 gap-2 text-center">
                    {["Match","Fees","Placement"].map((l, k) => (
                      <div key={l} className="bg-white/5 rounded-xl p-3">
                        <div className="font-stat text-secondary text-xl">{[94,98,96][k]}%</div>
                        <div className="text-[10px] text-muted-text">{l}</div>
                      </div>
                    ))}
                  </div>
                  <Link to="/book" className="block text-center mt-5 bg-violet/20 text-violet font-semibold py-2.5 rounded-xl hover:bg-violet/30 text-sm">
                    Get My Free Match →
                  </Link>
                </motion.div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <style>{`
        .hero-swiper .swiper-pagination-bullet { background: rgba(255,255,255,0.4); opacity: 1; }
        .hero-swiper .swiper-pagination-bullet-active { background: #6C63FF; width: 24px; border-radius: 4px; }
        .hero-swiper .swiper-button-prev, .hero-swiper .swiper-button-next { color: #fff; opacity: 0.5; }
        .hero-swiper .swiper-button-prev:hover, .hero-swiper .swiper-button-next:hover { opacity: 1; color: #6C63FF; }
        .hero-swiper .swiper-button-prev::after, .hero-swiper .swiper-button-next::after { font-size: 22px; }
        @media (max-width: 768px) {
          .hero-swiper .swiper-button-prev, .hero-swiper .swiper-button-next { display: none; }
        }
      `}</style>
    </section>
  );
}

function Stats() {
  return (
    <section className="px-4 sm:px-6 -mt-16 relative z-10">
      <div className="max-w-6xl mx-auto glass rounded-3xl p-6 sm:p-8 grid grid-cols-2 md:grid-cols-4 gap-6 neon-glow">
        <Stat end={4} suffix="+" label="Colleges Listed" />
        <Stat end={5000} suffix="+" label="Students Guided" />
        <Stat end={98} suffix="%" label="Satisfaction" />
        <Stat end={0} label="Hidden Fees ₹" />
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { n: 1, icon: "🔍", title: "Browse & Compare Colleges", desc: "Explore verified data, fees, and placements side by side." },
    { n: 2, icon: "🤖", title: "Get Smart Recommendations", desc: "Tell us your scores and budget — get matched in seconds." },
    { n: 3, icon: "📅", title: "Book Expert Consultation", desc: "Talk 1-on-1 with India's best career counselors." },
  ];
  return (
    <section className="py-20 sm:py-24 px-4 sm:px-6 relative">
      <div className="max-w-6xl mx-auto">
        <SectionHead k="How It Works" h="Your Journey to the Right College" />
        <div className="relative grid md:grid-cols-3 gap-6 mt-12">
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] border-t-2 border-dashed border-white/15" />
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.18 }}
              className="glass rounded-2xl p-7 text-center relative z-10"
            >
              <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-violet to-secondary flex items-center justify-center text-3xl mb-4 neon-glow">
                {s.icon}
              </div>
              <div className="font-stat text-violet text-xl">STEP {s.n}</div>
              <h3 className="font-display font-bold text-xl mt-1">{s.title}</h3>
              <p className="text-sm text-muted-text mt-2">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionHead({ k, h, sub }: { k: string; h: string; sub?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }} transition={{ duration: 0.5 }}
      className="text-center max-w-2xl mx-auto"
    >
      <div className="text-violet text-xs font-semibold uppercase tracking-[0.2em] mb-3">{k}</div>
      <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight">{h}</h2>
      {sub && <p className="text-muted-text mt-4 text-base sm:text-lg">{sub}</p>}
    </motion.div>
  );
}

function FeaturedColleges() {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6">
      <SectionHead k="Featured" h="Top Colleges Students Love" />
      <div className="max-w-7xl mx-auto mt-10">
        <Swiper
          modules={[Autoplay]} autoplay={{ delay: 4000 }}
          spaceBetween={16}
          breakpoints={{ 0:{slidesPerView:1.15}, 640:{slidesPerView:2.2}, 1024:{slidesPerView:3.2} }}
          loop
        >
          {colleges.map((c, i) => (
            <SwiperSlide key={c.id} className="!h-auto pb-2">
              <CollegeCard college={c} index={i}/>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

function SmartRecommend() {
  const [budget, setBudget] = useState(150000);
  const [interests, setInterests] = useState<string[]>([]);
  const [pct, setPct] = useState("");
  const [results, setResults] = useState<typeof colleges | null>(null);

  const tags = ["CSE","Mechanical","Civil","IT","ENTC","Electrical","AIDS"];

  const matches = useMemo(() => {
    return colleges
      .filter(c => c.fees.min <= budget * 1.2)
      .slice(0, 2);
  }, [budget]);

  const submit = () => setResults(matches);

  return (
    <section className="py-20 sm:py-24 px-4 sm:px-6 relative">
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      <div className="max-w-4xl mx-auto relative">
        <SectionHead k="Smart Match" h="Find Your Perfect College in 30 Seconds" sub="Answer 3 quick questions — we'll show your best matches."/>
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="glass rounded-3xl p-6 sm:p-10 mt-10 space-y-8"
        >
          <div>
            <label className="text-sm font-semibold flex justify-between mb-3">
              <span>Step 1 · Your Budget</span>
              <span className="text-secondary font-stat text-xl">₹{(budget/1000).toFixed(0)}K</span>
            </label>
            <input
              type="range" min={50000} max={500000} step={5000}
              value={budget} onChange={e => setBudget(+e.target.value)}
              className="w-full accent-secondary"
              aria-label="Budget"
            />
          </div>

          <div>
            <label className="text-sm font-semibold mb-3 block">Step 2 · Interests (tap to select)</label>
            <div className="flex flex-wrap gap-2">
              {tags.map(t => {
                const on = interests.includes(t);
                return (
                  <button
                    key={t}
                    onClick={() => setInterests(p => p.includes(t) ? p.filter(x => x!==t) : [...p, t])}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition min-h-[40px] ${
                      on ? "bg-violet text-white neon-glow" : "border border-white/15 text-muted-text hover:border-violet"
                    }`}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="text-sm font-semibold mb-3 block">Step 3 · Your 12th %</label>
            <div className="relative max-w-[180px]">
              <input
                type="number" min={0} max={100} value={pct} onChange={e => setPct(e.target.value)}
                placeholder="92"
                className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 pr-10 outline-none focus:border-violet"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-text">%</span>
            </div>
          </div>

          <button
            onClick={submit}
            className="w-full sm:w-auto bg-coral text-white font-semibold px-8 py-3.5 rounded-full neon-glow-coral hover:opacity-90 inline-flex items-center justify-center gap-2 min-h-[48px]"
          >
            Show My Matches <ArrowRight size={18}/>
          </button>
        </motion.div>

        <AnimatePresence>
          {results && (
            <motion.div
              layout
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              className="grid sm:grid-cols-2 gap-5 mt-6"
            >
              {results.map((c, i) => (
                <div key={c.id} className="relative">
                  <span className="absolute -top-2 left-4 bg-secondary text-secondary-foreground text-[10px] font-bold px-3 py-1 rounded-full z-10" title="Why this match? Matches your budget and interests">
                    {95 - i*4}% MATCH
                  </span>
                  <CollegeCard college={c} index={i}/>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function CourseHighlights() {
  const tabs = ["CSE","Mech","Civil","IT","ENTC"] as const;
  const [active, setActive] = useState<typeof tabs[number]>("CSE");
  const filtered = courses.filter(c => c.stream === active).concat(
    courses.filter(c => c.stream !== active)
  ).slice(0, 3);
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6">
      <SectionHead k="Courses" h="Explore Popular Courses" />
      <div className="max-w-6xl mx-auto mt-10">
        <div className="flex justify-center gap-1 sm:gap-2 mb-8 overflow-x-auto no-scrollbar">
          {tabs.map(t => (
            <button
              key={t}
              onClick={() => setActive(t)}
              className={`relative px-5 py-2.5 text-sm font-semibold rounded-full transition whitespace-nowrap min-h-[40px] ${
                active === t ? "text-light-text" : "text-muted-text hover:text-light-text"
              }`}
            >
              {t}
              {active === t && (
                <motion.div layoutId="tabpill" className="absolute inset-0 bg-violet/20 border border-violet rounded-full -z-10" />
              )}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="grid md:grid-cols-3 gap-5"
          >
            {filtered.map(c => (
              <div key={c.id} className="glass rounded-2xl p-6 hover:neon-glow transition">
                <h3 className="font-display font-bold text-lg">{c.name}</h3>
                <div className="flex flex-wrap gap-2 mt-3 text-[11px]">
                  <span className="px-2 py-1 rounded-full bg-white/5">⏱ {c.duration}</span>
                  <span className="px-2 py-1 rounded-full bg-white/5">💰 {c.avgFees}</span>
                  <span className="px-2 py-1 rounded-full bg-secondary/15 text-secondary">📈 {c.avgPackage}</span>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {c.scope.map(s => (
                    <span key={s} className="text-[10px] px-2 py-0.5 rounded-full border border-white/10 text-muted-text">{s}</span>
                  ))}
                </div>
                <Link to="/courses" className="text-violet text-sm font-semibold mt-5 inline-flex items-center gap-1">
                  Learn more <ArrowRight size={14}/>
                </Link>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

function MeetMentors() {
  const [flipped, setFlipped] = useState<string | null>(null);
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6">
      <SectionHead k="Mentors" h="Learn From India's Best Career Counselors" />
      <div className="max-w-6xl mx-auto mt-10 grid md:grid-cols-3 gap-6 perspective">
        {mentors.map((m, i) => (
          <motion.div
            key={m.id}
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.1 }}
            className="h-[340px] perspective"
            onMouseEnter={() => setFlipped(m.id)}
            onMouseLeave={() => setFlipped(null)}
            onClick={() => setFlipped(p => p === m.id ? null : m.id)}
          >
            <div className={`relative w-full h-full flip-card ${flipped === m.id ? "flipped" : ""}`}>
              <div className="flip-card-front absolute inset-0 glass rounded-3xl p-7 flex flex-col items-center justify-center text-center">
                <div className="w-28 h-28 rounded-full flex items-center justify-center font-display font-bold text-3xl text-white" style={{ background: m.gradient }}>
                  {m.initials}
                </div>
                <h3 className="font-display font-bold text-xl mt-5">{m.name}</h3>
                <div className="text-sm text-secondary mt-1">{m.designation}</div>
                <div className="mt-4 px-3 py-1 rounded-full bg-violet/20 text-violet text-xs font-semibold">{m.experience} Experience</div>
                <div className="text-xs text-muted-text mt-4">Hover to see more →</div>
              </div>
              <div className="flip-card-back absolute inset-0 glass rounded-3xl p-7 flex flex-col">
                <h3 className="font-display font-bold text-lg">{m.name}</h3>
                <p className="text-sm text-muted-text mt-3 flex-1">{m.bio}</p>
                <div className="flex flex-wrap gap-1.5 my-4">
                  {m.specs.map(s => (
                    <span key={s} className="text-[10px] px-2 py-1 rounded-full border border-violet/40 text-violet">{s}</span>
                  ))}
                </div>
                <Link to="/book" className="bg-coral text-white font-semibold py-2.5 rounded-xl text-sm text-center hover:opacity-90">Book With Me →</Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function SuccessStories() {
  const [openId, setOpenId] = useState<string | null>(null);
  const stories = testimonials.slice(0, 3);
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6">
      <SectionHead k="Success Stories" h="Students Who Changed Their Future" />
      <div className="max-w-6xl mx-auto mt-10 grid md:grid-cols-3 gap-5">
        {stories.map((t, i) => (
          <motion.button
            key={t.id}
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.1 }}
            whileHover={{ y: -8 }}
            onClick={() => setOpenId(t.id)}
            className="relative rounded-2xl overflow-hidden h-56 text-left group"
            style={{ background: t.gradient }}
          >
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full border-2 border-white/80 flex items-center justify-center group-hover:scale-110 transition">
                <Play size={26} className="text-white ml-1" />
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
              <div className="font-display font-bold text-white text-lg">{t.name}</div>
              <div className="text-xs text-white/80 mt-1">{t.tagline}</div>
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {openId && (() => {
          const t = stories.find(x => x.id === openId)!;
          return (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={() => setOpenId(null)} role="dialog" aria-modal="true"
            >
              <motion.div
                initial={{ scale: 0.85 }} animate={{ scale: 1 }} exit={{ scale: 0.85 }}
                onClick={e => e.stopPropagation()}
                className="glass rounded-3xl p-7 max-w-lg w-full relative"
              >
                <button onClick={() => setOpenId(null)} aria-label="Close" className="absolute top-3 right-3 p-1 rounded hover:bg-white/10"><X size={18}/></button>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center font-display font-bold text-xl text-white" style={{ background: t.gradient }}>{t.initials}</div>
                  <div>
                    <div className="font-display font-bold text-lg">{t.name}</div>
                    <div className="text-xs text-secondary">{t.college} · Class of {t.year}</div>
                  </div>
                </div>
                <p className="text-sm text-muted-text mt-5 leading-relaxed">"{t.quote}"</p>
                <div className="grid grid-cols-2 gap-3 mt-5">
                  <div className="bg-white/5 rounded-xl p-4">
                    <div className="text-[10px] text-muted-text uppercase">Before</div>
                    <div className="text-sm mt-1">{t.before}</div>
                  </div>
                  <div className="bg-secondary/10 rounded-xl p-4 border border-secondary/30">
                    <div className="text-[10px] text-secondary uppercase">After</div>
                    <div className="text-sm mt-1">{t.after}</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>
    </section>
  );
}

function CollegeOfMonth() {
  const c = colleges.find(x => x.collegeOfMonth) || colleges[0];
  return (
    <section className="py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto bg-card-dark rounded-3xl p-6 sm:p-10 border-glow border border-violet/30">
        <div className="text-violet text-xs font-semibold uppercase tracking-[0.2em] mb-3">College of the Month</div>
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl">{c.name}</h2>
            <div className="text-muted-text mt-2">{c.location}</div>
            <div className="grid grid-cols-2 gap-3 mt-6">
              {[
                { l: "Placement", v: `${c.placement.percentage}%` },
                { l: "Avg Package", v: `₹${c.placement.avgPackage} LPA` },
                { l: "NAAC", v: c.naacGrade },
                { l: "Ranking", v: c.ranking },
              ].map(s => (
                <div key={s.l} className="glass rounded-xl p-4">
                  <div className="text-[10px] text-muted-text uppercase">{s.l}</div>
                  <div className="font-stat text-2xl text-secondary mt-1">{s.v}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="glass rounded-2xl p-7" style={{ background: c.heroGradient + ", rgba(255,255,255,0.05)" }}>
            <h3 className="font-display font-bold text-xl">Why students love it</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {["96% placement record with top tech companies", "Strong alumni network across India and abroad", "Affordable fees with merit scholarships available"].map(b => (
                <li key={b} className="flex gap-2"><Check size={18} className="text-secondary shrink-0 mt-0.5"/> {b}</li>
              ))}
            </ul>
            <Link to="/colleges/$slug" params={{slug: c.slug}} className="mt-6 inline-flex bg-coral text-white font-semibold px-5 py-3 rounded-full neon-glow-coral">Explore This College →</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  const items = [
    { i: Scale, t: "Side-by-Side Comparison", d: "Compare up to 4 colleges at once." },
    { i: UserCheck, t: "Expert Consultants", d: "IIT/NIT alumni with 5+ years experience." },
    { i: ShieldCheck, t: "Verified Data", d: "All college data verified quarterly." },
    { i: Smartphone, t: "Mobile-First", d: "Designed for students on the go." },
    { i: Zap, t: "Instant Booking", d: "Book a session in under 2 minutes." },
    { i: Wallet, t: "Transparent Fees", d: "No hidden charges, ever." },
  ];
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6">
      <SectionHead k="Why Us" h="Why 5000+ Students Trust CareerCompass" />
      <div className="max-w-6xl mx-auto mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((it, i) => (
          <motion.div
            key={it.t}
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.07 }}
            whileHover={{ y: -6 }}
            className="glass rounded-2xl p-6 hover:neon-glow transition-shadow"
          >
            <div className="w-12 h-12 rounded-xl bg-violet/20 text-violet flex items-center justify-center mb-4"><it.i size={22}/></div>
            <h3 className="font-display font-bold text-lg">{it.t}</h3>
            <p className="text-sm text-muted-text mt-1.5">{it.d}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function CompareTeaser() {
  const a = colleges[0], b = colleges[2];
  const rows = [
    { l: "Annual Fees", a: `₹${(a.fees.min/1000).toFixed(0)}K`, b: `₹${(b.fees.min/1000).toFixed(0)}K` },
    { l: "Placement %", a: `${a.placement.percentage}%`, b: `${b.placement.percentage}%` },
    { l: "NAAC Grade", a: a.naacGrade, b: b.naacGrade, blur: true },
    { l: "Avg Package", a: `₹${a.placement.avgPackage} LPA`, b: `₹${b.placement.avgPackage} LPA`, blur: true },
  ];
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6">
      <SectionHead k="Compare" h="See How Colleges Stack Up" />
      <div className="max-w-3xl mx-auto mt-10 glass rounded-2xl overflow-hidden">
        <div className="grid grid-cols-3 bg-violet/10 p-4 font-display font-bold text-sm">
          <div className="text-muted-text">Metric</div>
          <div className="text-center">{a.name}</div>
          <div className="text-center">{b.name}</div>
        </div>
        {rows.map((r, i) => (
          <div key={r.l} className={`grid grid-cols-3 p-4 text-sm border-t border-white/5 relative ${r.blur ? "filter blur-sm select-none" : ""}`}>
            <div className="text-muted-text">{r.l}</div>
            <div className="text-center">{r.a}</div>
            <div className="text-center">{r.b}</div>
            {i === 2 && (
              <div className="absolute inset-x-0 top-0 bottom-[-100px] flex items-center justify-center filter-none backdrop-blur-[2px] bg-dark/30">
                <Link to="/compare" className="bg-coral text-white font-semibold px-6 py-3 rounded-full neon-glow-coral">See Full Comparison →</Link>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

function Webinars() {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6">
      <SectionHead k="Live Sessions" h="Free Webinars — Join & Learn" />
      <div className="max-w-6xl mx-auto mt-10 grid md:grid-cols-3 gap-5">
        {events.map((e, i) => (
          <motion.div
            key={e.id}
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: i*0.1 }}
            className="glass rounded-2xl p-6 border border-secondary/20"
          >
            <div className="text-secondary text-xs font-semibold uppercase">{e.date} · {e.time}</div>
            <h3 className="font-display font-bold text-lg mt-2 leading-tight">{e.title}</h3>
            <p className="text-sm text-muted-text mt-2">{e.topic}</p>
            <div className="mt-4 mb-4"><Countdown target={e.targetDate}/></div>
            <Link to="/book" className="block text-center bg-secondary text-secondary-foreground font-semibold py-2.5 rounded-xl hover:opacity-90 text-sm">Register Free →</Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function BlogPreview() {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6">
      <SectionHead k="Blog" h="Latest from Our Experts" />
      <div className="max-w-6xl mx-auto mt-10 grid md:grid-cols-3 gap-5">
        {blogPosts.slice(0,3).map((b, i) => (
          <motion.div
            key={b.id}
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: i*0.1 }}
            whileHover={{ y: -6 }}
            className="glass rounded-2xl overflow-hidden"
          >
            <div className="h-36" style={{ background: b.gradient }} />
            <div className="p-5">
              <span className="inline-block px-2 py-1 bg-violet/20 text-violet text-[10px] font-semibold rounded-full uppercase">{b.category}</span>
              <h3 className="font-display font-bold text-lg mt-3 leading-tight">{b.title}</h3>
              <div className="text-xs text-muted-text mt-3">{b.readTime}</div>
              <Link to="/blog/$slug" params={{slug: b.slug}} className="text-violet text-sm font-semibold mt-3 inline-flex items-center gap-1">
                Read More <ArrowRight size={14}/>
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function FAQ() {
  const items = [
    { q: "How does CareerCompass work?", a: "Browse colleges, get smart matches, and book a 1-on-1 session with our experts. We guide you through college, branch, and scholarship choices." },
    { q: "Is the consultation really worth ₹499?", a: "Yes. We help you save lakhs in wrong-college costs and find scholarships averaging ₹45,000+ per student." },
    { q: "Can my parents join the session?", a: "Absolutely. We encourage parents to join — most decisions are family decisions." },
    { q: "What if I need to reschedule?", a: "You can reschedule once for free up to 12 hours before your slot." },
    { q: "Do you cover scholarship guidance?", a: "Yes. Our Scholarship Hunt session (₹199) finds scholarships matching your profile." },
    { q: "Which exams do you support? (JEE/MHT-CET/KCET)", a: "All major Indian engineering entrance exams including JEE Main, MHT-CET, KCET, EAMCET, COMEDK, and more." },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6">
      <SectionHead k="FAQ" h="Got Questions? We've Got Answers." />
      <div className="max-w-3xl mx-auto mt-10 space-y-3">
        {items.map((it, i) => (
          <div key={i} className="glass rounded-2xl overflow-hidden">
            <button
              onClick={() => setOpen(p => p === i ? null : i)}
              className="w-full text-left p-5 flex items-center justify-between gap-4 min-h-[60px]"
              aria-expanded={open === i}
            >
              <span className="font-display font-semibold">{it.q}</span>
              <ChevronDown className={`shrink-0 transition-transform ${open === i ? "rotate-180" : ""}`} size={20}/>
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-5 text-sm text-muted-text leading-relaxed">{it.a}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}

function TrustedBy() {
  const logos = ["Times of India Education","Shiksha.com","CollegeDekho","Maharashtra Times","Education Times"];
  return (
    <section className="py-12 px-4">
      <div className="text-center text-xs text-muted-text uppercase tracking-[0.25em] mb-6">Trusted by students across India</div>
      <Marquee items={logos}/>
    </section>
  );
}

function LeadCTA() {
  const [name, setName] = useState(""); const [phone, setPhone] = useState(""); const [email, setEmail] = useState("");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !email) return;
    toast.success("✅ We'll contact you within 24 hours!");
    setName(""); setPhone(""); setEmail("");
  };
  return (
    <section className="px-4 sm:px-6 py-16">
      <div className="max-w-6xl mx-auto rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden" style={{ background: "linear-gradient(135deg,#6C63FF 0%,#FF6B6B 100%)" }}>
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/10 blob blur-2xl"/>
        <h2 className="font-display font-bold text-3xl sm:text-4xl">Get FREE Career Guidance Today</h2>
        <p className="text-white/90 mt-3">Join 5000+ students. No spam, no hidden fees.</p>
        <form onSubmit={submit} className="mt-7 flex flex-col sm:flex-row gap-3 max-w-3xl mx-auto">
          <input value={name} onChange={e=>setName(e.target.value)} placeholder="Name" required className="flex-1 px-4 py-3 rounded-full bg-white/95 text-slate-900 placeholder:text-slate-500 outline-none"/>
          <input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="Phone" required className="flex-1 px-4 py-3 rounded-full bg-white/95 text-slate-900 placeholder:text-slate-500 outline-none"/>
          <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" required className="flex-1 px-4 py-3 rounded-full bg-white/95 text-slate-900 placeholder:text-slate-500 outline-none"/>
          <button className="bg-dark text-white font-semibold px-6 py-3 rounded-full hover:opacity-90 whitespace-nowrap">Claim Free Guidance →</button>
        </form>
      </div>
    </section>
  );
}

function Home() {
  return (
    <div className="overflow-hidden">
      <Hero />
      <Stats />
      <HowItWorks />
      <Marquee items={["ENGINEERING","CAREER GUIDANCE","COLLEGE COMPARE","EXPERT SESSIONS","SCHOLARSHIPS"]}/>
      <FeaturedColleges />
      <SmartRecommend />
      <CourseHighlights />
      <MeetMentors />
      <Marquee items={["5000+ STUDENTS GUIDED","98% SATISFACTION","₹0 HIDDEN FEES","VERIFIED DATA"]}/>
      <SuccessStories />
      <CollegeOfMonth />
      <WhyChooseUs />
      <CompareTeaser />
      <Webinars />
      <BlogPreview />
      <FAQ />
      <TrustedBy />
      <LeadCTA />
      <LeadCaptureModal />
    </div>
  );
}
