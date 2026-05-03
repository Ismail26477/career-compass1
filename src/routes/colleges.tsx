import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { colleges } from "@/data/colleges";
import CollegeCard from "@/components/CollegeCard";

export const Route = createFileRoute("/colleges")({
  head: () => ({
    meta: [
      { title: "Top Engineering Colleges in India — CareerCompass" },
      { name: "description", content: "Browse and compare top engineering colleges. Filter by fees, location, course, and placement records." },
      { property: "og:title", content: "Explore Engineering Colleges — CareerCompass" },
      { property: "og:description", content: "Find your dream engineering college with verified data and expert reviews." },
    ],
  }),
  component: CollegesPage,
});

function CollegesPage() {
  const [q, setQ] = useState("");
  const [fee, setFee] = useState(500000);
  const [city, setCity] = useState("All");
  const [course, setCourse] = useState<string[]>([]);
  const [placement, setPlacement] = useState(0);
  const [showFilter, setShowFilter] = useState(false);

  const filtered = useMemo(() => {
    return colleges.filter(c => {
      if (q && !c.name.toLowerCase().includes(q.toLowerCase()) && !c.city.toLowerCase().includes(q.toLowerCase())) return false;
      if (c.fees.min > fee) return false;
      if (city !== "All" && c.city !== city) return false;
      if (course.length && !c.courses.some(x => course.some(cs => x.name.toLowerCase().includes(cs.toLowerCase())))) return false;
      if (placement && c.placement.percentage < placement) return false;
      return true;
    });
  }, [q, fee, city, course, placement]);

  const Filters = (
    <div className="space-y-6">
      <div>
        <label className="text-xs font-semibold uppercase text-muted-text">Fee Up To</label>
        <input type="range" min={50000} max={500000} step={10000} value={fee} onChange={e=>setFee(+e.target.value)} className="w-full accent-violet mt-2"/>
        <div className="text-secondary font-stat text-xl">₹{(fee/1000).toFixed(0)}K</div>
      </div>
      <div>
        <label className="text-xs font-semibold uppercase text-muted-text">Location</label>
        <select value={city} onChange={e=>setCity(e.target.value)} className="w-full mt-2 bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 outline-none focus:border-violet">
          {["All","Pune","Mumbai","Nashik","Aurangabad"].map(c => <option key={c}>{c}</option>)}
        </select>
      </div>
      <div>
        <label className="text-xs font-semibold uppercase text-muted-text">Course</label>
        <div className="flex flex-wrap gap-2 mt-2">
          {["CSE","Mech","Civil","IT","ENTC"].map(c => {
            const on = course.includes(c);
            return (
              <button key={c} onClick={()=>setCourse(p=>p.includes(c)?p.filter(x=>x!==c):[...p,c])}
                className={`px-3 py-1.5 rounded-full text-xs ${on?"bg-violet text-white":"border border-white/15 text-muted-text"}`}>
                {c}
              </button>
            );
          })}
        </div>
      </div>
      <div>
        <label className="text-xs font-semibold uppercase text-muted-text">Placement %</label>
        <div className="flex flex-col gap-1.5 mt-2">
          {[{l:"Any",v:0},{l:"70%+",v:70},{l:"80%+",v:80},{l:"90%+",v:90}].map(o=>(
            <label key={o.v} className="flex items-center gap-2 text-sm cursor-pointer">
              <input type="radio" checked={placement===o.v} onChange={()=>setPlacement(o.v)} className="accent-violet"/>
              {o.l}
            </label>
          ))}
        </div>
      </div>
      <div className="flex gap-2 pt-2">
        <button onClick={()=>{setQ("");setFee(500000);setCity("All");setCourse([]);setPlacement(0);}} className="flex-1 text-xs px-3 py-2.5 rounded-lg border border-white/15 hover:border-violet">Clear All</button>
        <button onClick={()=>setShowFilter(false)} className="flex-1 text-xs px-3 py-2.5 rounded-lg bg-violet text-white">Apply</button>
      </div>
    </div>
  );

  return (
    <div className="pb-32">
      <section className="py-12 sm:py-16 px-4 sm:px-6 relative overflow-hidden">
        <div className="absolute inset-0 gradient-mesh opacity-50"/>
        <div className="max-w-7xl mx-auto relative">
          <h1 className="font-display font-bold text-3xl sm:text-5xl tracking-tight">Explore Top <span className="text-gradient">Engineering Colleges</span></h1>
          <p className="text-muted-text mt-3 max-w-xl">Verified data, real placements, transparent fees. Find your perfect fit.</p>
          <div className="mt-6 max-w-xl glass rounded-full flex items-center gap-2 px-4 py-2.5">
            <Search size={18} className="text-muted-text"/>
            <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search by college or city…" className="bg-transparent outline-none flex-1 text-sm"/>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[260px_1fr] gap-6">
          <aside className="hidden lg:block sticky top-24 self-start glass rounded-2xl p-5 h-fit">
            <h3 className="font-display font-bold text-lg mb-4 flex items-center gap-2"><SlidersHorizontal size={16}/> Filters</h3>
            {Filters}
          </aside>

          <div className="lg:hidden mb-4 flex items-center justify-between">
            <span className="text-sm text-muted-text">{filtered.length} colleges</span>
            <button onClick={()=>setShowFilter(true)} className="bg-violet/20 text-violet font-semibold px-4 py-2 rounded-full text-sm flex items-center gap-2 min-h-[40px]">
              <SlidersHorizontal size={14}/> Filters
            </button>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {filtered.length === 0 && <div className="col-span-full text-center py-20 text-muted-text">No colleges match your filters.</div>}
            {filtered.map((c, i) => <CollegeCard key={c.id} college={c} index={i}/>)}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {showFilter && (
          <>
            <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 bg-black/60 z-50 lg:hidden" onClick={()=>setShowFilter(false)}/>
            <motion.div
              initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 22 }}
              className="fixed bottom-0 left-0 right-0 bg-card-dark rounded-t-3xl z-50 lg:hidden p-6 max-h-[85vh] overflow-y-auto no-scrollbar"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-bold text-xl">Filters</h3>
                <button onClick={()=>setShowFilter(false)} aria-label="Close"><X/></button>
              </div>
              {Filters}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
