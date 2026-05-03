import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { courses } from "@/data/courses";
import { ArrowRight, ChevronDown } from "lucide-react";

export const Route = createFileRoute("/courses")({
  head: () => ({
    meta: [
      { title: "Engineering Courses & Streams — CareerCompass" },
      { name: "description", content: "Explore engineering courses: CSE, Mechanical, Civil, IT, ENTC, Electrical, AI/Data Science with fees, packages, and career scope." },
      { property: "og:title", content: "Find the Right Engineering Course" },
      { property: "og:description", content: "Course comparison with fees, packages, and career insights." },
    ],
  }),
  component: CoursesPage,
});

const tabs = ["All","CSE","Mech","Civil","IT","ENTC","EE","AIDS"];

function CoursesPage() {
  const [tab, setTab] = useState("All");
  const [open, setOpen] = useState<string | null>(null);
  const list = tab === "All" ? courses : courses.filter(c => c.stream === tab);

  return (
    <div className="px-4 sm:px-6 py-12 pb-20">
      <section className="text-center max-w-3xl mx-auto mb-12">
        <div className="text-violet text-xs font-semibold uppercase tracking-[0.2em] mb-3">Courses</div>
        <h1 className="font-display font-bold text-3xl sm:text-5xl">Find the Right <span className="text-gradient">Course for You</span></h1>
        <p className="text-muted-text mt-3">Detailed info on every popular engineering branch with fees, packages, and career outlook.</p>
      </section>

      <div className="max-w-6xl mx-auto mb-8 flex flex-wrap justify-center gap-2">
        {tabs.map(t => (
          <button key={t} onClick={()=>setTab(t)} className={`relative px-4 py-2 rounded-full text-sm font-semibold min-h-[40px] ${tab===t?"text-light-text":"text-muted-text"}`}>
            {t}
            {tab===t && <motion.div layoutId="ctab" className="absolute inset-0 bg-violet/20 border border-violet rounded-full -z-10"/>}
          </button>
        ))}
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {list.map((c, i) => (
          <motion.div key={c.id} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:i*0.05}} className="glass rounded-2xl overflow-hidden">
            <div className="p-5">
              <h3 className="font-display font-bold text-lg">{c.name}</h3>
              <div className="flex flex-wrap gap-2 mt-3 text-[11px]">
                <span className="px-2 py-1 rounded-full bg-white/5">⏱ {c.duration}</span>
                <span className="px-2 py-1 rounded-full bg-white/5">💰 {c.avgFees}</span>
                <span className="px-2 py-1 rounded-full bg-secondary/15 text-secondary">📈 {c.avgPackage}</span>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-4">
                {c.scope.map(s => <span key={s} className="text-[10px] px-2 py-0.5 rounded-full border border-white/10 text-muted-text">{s}</span>)}
              </div>
              <button onClick={()=>setOpen(p=>p===c.id?null:c.id)} className="w-full mt-5 flex items-center justify-between text-violet text-sm font-semibold">
                {open===c.id ? "Hide details" : "Explore"} <ChevronDown size={16} className={`transition ${open===c.id?"rotate-180":""}`}/>
              </button>
            </div>
            <AnimatePresence>
              {open===c.id && (
                <motion.div initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}} className="overflow-hidden border-t border-white/5">
                  <div className="p-5 space-y-4 text-sm">
                    <p className="text-muted-text leading-relaxed">{c.description}</p>
                    <div>
                      <div className="text-xs text-muted-text uppercase mb-2">Top Colleges</div>
                      <div className="flex flex-wrap gap-1.5">
                        {c.colleges.map(x => <span key={x} className="px-2 py-1 bg-violet/10 text-violet text-xs rounded-full">{x}</span>)}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-text uppercase mb-2">Top Recruiters</div>
                      <div className="flex flex-wrap gap-1.5">
                        {c.topCompanies.map(x => <span key={x} className="px-2 py-1 bg-white/5 text-xs rounded-full">{x}</span>)}
                      </div>
                    </div>
                    <Link to="/book" className="block text-center bg-coral text-white font-semibold py-2.5 rounded-xl mt-4 hover:opacity-90 text-sm">Book Course Guidance →</Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
