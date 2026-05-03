import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { scholarships } from "@/data/scholarships";

export const Route = createFileRoute("/scholarships")({
  head: () => ({
    meta: [
      { title: "Scholarships for Indian Engineering Students — CareerCompass" },
      { name: "description", content: "Discover state, central, private and merit-based scholarships worth ₹45,000+ avg per student." },
      { property: "og:title", content: "Find Your Scholarship" },
      { property: "og:description", content: "Curated list of scholarships for engineering aspirants in India." },
    ],
  }),
  component: ScholarPage,
});

const cats = ["All","State Govt","Central Govt","Private","Merit-Based"] as const;

function ScholarPage() {
  const [cat, setCat] = useState<typeof cats[number]>("All");
  const list = cat === "All" ? scholarships : scholarships.filter(s => s.category === cat);
  return (
    <div className="px-4 sm:px-6 py-12 pb-20">
      <section className="text-center max-w-3xl mx-auto mb-10 relative">
        <div className="text-violet text-xs font-semibold uppercase tracking-[0.2em] mb-3">Scholarships</div>
        <h1 className="font-display font-bold text-3xl sm:text-5xl">Don't Let Money Stop Your <span className="text-gradient">Dream</span></h1>
        <p className="text-muted-text mt-3">Discover scholarships worth ₹45,000+ avg per student.</p>
      </section>

      <div className="max-w-6xl mx-auto mb-8 flex flex-wrap justify-center gap-2">
        {cats.map(t => (
          <button key={t} onClick={()=>setCat(t)} className={`relative px-4 py-2 rounded-full text-sm font-semibold min-h-[40px] ${cat===t?"text-light-text":"text-muted-text"}`}>
            {t}
            {cat===t && <motion.div layoutId="schtab" className="absolute inset-0 bg-violet/20 border border-violet rounded-full -z-10"/>}
          </button>
        ))}
      </div>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-5">
        {list.map((s,i)=>(
          <motion.div key={s.id} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:i*0.05}} whileHover={{y:-4}} className="glass rounded-2xl p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display font-bold text-lg leading-tight">{s.name}</h3>
                <div className="text-xs text-muted-text mt-1">{s.provider}</div>
              </div>
              <div className="px-3 py-1.5 bg-secondary/15 text-secondary font-stat text-lg rounded-xl shrink-0">{s.amount}</div>
            </div>
            <p className="text-sm text-muted-text mt-3 leading-relaxed">{s.eligibility}</p>
            <div className="flex items-center justify-between mt-4">
              <span className="text-[10px] px-2 py-1 rounded-full border border-white/10 text-muted-text">{s.category}</span>
              <span className={`text-xs font-semibold ${s.deadlineDays<7?"text-coral":"text-muted-text"}`}>{s.deadlineDays} days left</span>
            </div>
            <button className="mt-4 w-full text-sm font-semibold py-2.5 rounded-xl bg-violet/15 text-violet hover:bg-violet/25">View Details →</button>
          </motion.div>
        ))}
      </div>

      <div className="max-w-4xl mx-auto mt-12 rounded-3xl p-8 sm:p-10 text-center text-white" style={{background:"linear-gradient(135deg,#FF6B6B,#6C63FF)"}}>
        <h2 className="font-display font-bold text-2xl sm:text-3xl">Can't find the right scholarship?</h2>
        <p className="mt-2 text-white/85">Let our experts search for you.</p>
        <Link to="/book" className="inline-flex mt-5 bg-dark px-6 py-3 rounded-full font-semibold">Book a Scholarship Session — ₹199 →</Link>
      </div>
    </div>
  );
}
