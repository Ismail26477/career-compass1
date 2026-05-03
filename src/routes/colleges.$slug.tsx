import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { findCollege } from "@/data/colleges";
import { Star, MapPin, Calendar, Award, ChevronDown } from "lucide-react";
import { toast } from "sonner";
import { FaWhatsapp } from "react-icons/fa";

export const Route = createFileRoute("/colleges/$slug")({
  loader: ({ params }) => {
    const c = findCollege(params.slug);
    if (!c) throw notFound();
    return c;
  },
  head: ({ loaderData }) => ({
    meta: loaderData ? [
      { title: `${loaderData.name} — Fees, Placements & Admission | CareerCompass` },
      { name: "description", content: `${loaderData.name} (${loaderData.location}). Avg package ₹${loaderData.placement.avgPackage} LPA, ${loaderData.placement.percentage}% placement, NAAC ${loaderData.naacGrade}.` },
      { property: "og:title", content: `${loaderData.name} — Detailed College Info` },
      { property: "og:description", content: loaderData.about.slice(0, 160) },
    ] : [],
  }),
  errorComponent: ({ error }) => <div className="p-10 text-center"><p>{error.message}</p><Link to="/colleges" className="text-violet underline">Back to colleges</Link></div>,
  notFoundComponent: () => <div className="p-10 text-center">College not found. <Link to="/colleges" className="text-violet underline">Browse all</Link></div>,
  component: CollegeDetailPage,
});

const tabs = ["Overview","Courses","Fees","Placements","Facilities","Admission"] as const;
type Tab = typeof tabs[number];

function CollegeDetailPage() {
  const c: import("@/data/colleges").College = Route.useLoaderData();
  const [tab, setTab] = useState<Tab>("Overview");
  const [openCourse, setOpenCourse] = useState<string | null>(null);

  return (
    <div className="pb-20">
      <div className="h-56 sm:h-72 relative" style={{ background: c.heroGradient }}>
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/30 to-transparent"/>
        <div className="absolute bottom-0 left-0 right-0 max-w-7xl mx-auto px-4 sm:px-6 pb-6">
          <div className="flex items-end gap-4">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl glass flex items-center justify-center font-display font-bold text-3xl">{c.initials}</div>
            <div>
              <h1 className="font-display font-bold text-2xl sm:text-4xl">{c.name}</h1>
              <div className="flex flex-wrap gap-3 text-xs sm:text-sm text-muted-text mt-1">
                <span className="flex items-center gap-1"><MapPin size={14}/> {c.location}</span>
                <span className="flex items-center gap-1"><Star size={14} className="text-yellow-400 fill-yellow-400"/> {c.reviews.rating} ({c.reviews.count})</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="sticky top-16 z-20 glass-strong border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex gap-1 overflow-x-auto no-scrollbar">
          {tabs.map(t => (
            <button key={t} onClick={()=>setTab(t)} className={`px-4 py-3 text-sm font-semibold whitespace-nowrap relative min-h-[44px] ${tab===t?"text-violet":"text-muted-text hover:text-light-text"}`}>
              {t}
              {tab===t && <motion.div layoutId="ctab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-violet"/>}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-8 grid lg:grid-cols-[1fr_320px] gap-8">
        <div>
          <AnimatePresence mode="wait">
            <motion.div key={tab} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:0.25}}>
              {tab === "Overview" && (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                    {[
                      {l:"Established",v:c.established},
                      {l:"NAAC",v:c.naacGrade},
                      {l:"Ranking",v:c.ranking},
                      {l:"Affiliation",v:c.affiliation},
                      {l:"Approvals",v:c.approvals.join(", ")},
                    ].map(s=>(
                      <div key={s.l} className="glass rounded-xl p-3">
                        <div className="text-[10px] text-muted-text uppercase">{s.l}</div>
                        <div className="text-sm font-semibold mt-1">{s.v}</div>
                      </div>
                    ))}
                  </div>
                  <div className="glass rounded-2xl p-6">
                    <h2 className="font-display font-bold text-xl mb-3">About {c.name}</h2>
                    {c.about.split("\n\n").map((p,i)=><p key={i} className="text-sm text-muted-text leading-relaxed mb-3">{p}</p>)}
                    <div className="flex flex-wrap gap-2 mt-4">
                      {c.tags.map(t=><span key={t} className="px-3 py-1 rounded-full bg-violet/15 text-violet text-xs font-semibold">{t}</span>)}
                    </div>
                  </div>
                </div>
              )}
              {tab === "Courses" && (
                <div className="space-y-3">
                  {c.courses.map(co => (
                    <div key={co.name} className="glass rounded-xl">
                      <button onClick={()=>setOpenCourse(p=>p===co.name?null:co.name)} className="w-full flex items-center justify-between p-5 text-left">
                        <div>
                          <div className="font-display font-bold">{co.name}</div>
                          <div className="text-xs text-muted-text mt-1">{co.duration} · {co.intake} seats</div>
                        </div>
                        <ChevronDown className={`transition ${openCourse===co.name?"rotate-180":""}`}/>
                      </button>
                      <AnimatePresence>
                        {openCourse===co.name && (
                          <motion.div initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}} className="overflow-hidden">
                            <div className="px-5 pb-5 grid sm:grid-cols-2 gap-3 text-sm">
                              <div><span className="text-muted-text">Fees: </span>₹{co.fees.toLocaleString()}/yr</div>
                              <div><span className="text-muted-text">Eligibility: </span>{co.eligibility}</div>
                              <div className="sm:col-span-2"><span className="text-muted-text">Career Scope: </span>{co.scope}</div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              )}
              {tab === "Fees" && (
                <div className="glass rounded-2xl overflow-hidden">
                  <table className="w-full text-sm">
                    <thead className="bg-violet/10">
                      <tr><th className="text-left p-4">Year</th><th className="text-right p-4">Tuition + Fees</th></tr>
                    </thead>
                    <tbody>
                      {c.fees.yearWise.map((f,i)=>(
                        <tr key={i} className="border-t border-white/5"><td className="p-4">Year {i+1}</td><td className="p-4 text-right">₹{f.toLocaleString()}</td></tr>
                      ))}
                      <tr className="border-t border-white/10 bg-secondary/5">
                        <td className="p-4 font-bold">Total Course Fee</td>
                        <td className="p-4 text-right font-bold text-secondary">₹{c.fees.yearWise.reduce((a,b)=>a+b,0).toLocaleString()}</td>
                      </tr>
                    </tbody>
                  </table>
                  <div className="p-4 border-t border-white/5">
                    <button onClick={()=>toast.success("📥 Brochure download link sent to WhatsApp!")} className="bg-violet text-white px-4 py-2.5 rounded-full text-sm font-semibold">Download Brochure</button>
                  </div>
                </div>
              )}
              {tab === "Placements" && (
                <div className="space-y-5">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="glass rounded-xl p-4 text-center"><div className="text-[10px] text-muted-text uppercase">Highest</div><div className="font-stat text-2xl text-secondary mt-1">₹{c.placement.highestPackage}L</div></div>
                    <div className="glass rounded-xl p-4 text-center"><div className="text-[10px] text-muted-text uppercase">Avg</div><div className="font-stat text-2xl text-secondary mt-1">₹{c.placement.avgPackage}L</div></div>
                    <div className="glass rounded-xl p-4 text-center"><div className="text-[10px] text-muted-text uppercase">Placement</div><div className="font-stat text-2xl text-secondary mt-1">{c.placement.percentage}%</div></div>
                  </div>
                  <div className="glass rounded-2xl p-6">
                    <h3 className="font-display font-bold mb-4">Placement % Over Years</h3>
                    <div className="space-y-3">
                      {c.placement.yearWise.map(y => (
                        <div key={y.year}>
                          <div className="flex justify-between text-xs mb-1"><span>{y.year}</span><span className="text-secondary font-stat">{y.percentage}%</span></div>
                          <div className="h-3 bg-white/5 rounded-full overflow-hidden">
                            <motion.div initial={{width:0}} whileInView={{width:`${y.percentage}%`}} viewport={{once:true}} transition={{duration:1.2}} className="h-full bg-gradient-to-r from-violet to-secondary"/>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="glass rounded-2xl p-6">
                    <h3 className="font-display font-bold mb-3">Top Recruiters</h3>
                    <div className="flex flex-wrap gap-2">
                      {c.placement.topRecruiters.map(r => <span key={r} className="px-3 py-1.5 rounded-lg border border-white/10 text-sm">{r}</span>)}
                    </div>
                  </div>
                </div>
              )}
              {tab === "Facilities" && (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {c.facilities.map(f => (
                    <div key={f.name} className="glass rounded-xl p-5">
                      <div className="text-3xl">{f.icon}</div>
                      <div className="font-display font-bold mt-2">{f.name}</div>
                      <div className="text-xs text-muted-text mt-1">{f.desc}</div>
                    </div>
                  ))}
                </div>
              )}
              {tab === "Admission" && (
                <div className="relative pl-8">
                  <div className="absolute left-3 top-2 bottom-2 w-0.5 bg-violet/30"/>
                  {c.admissionProcess.map((s,i)=>(
                    <motion.div key={i} initial={{opacity:0,x:-10}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{delay:i*0.1}} className="relative mb-6">
                      <div className="absolute -left-8 top-0 w-6 h-6 rounded-full bg-violet flex items-center justify-center text-xs font-bold">{i+1}</div>
                      <div className="glass rounded-xl p-4">
                        <div className="font-display font-bold">{s.title}</div>
                        <div className="text-sm text-muted-text mt-1">{s.desc}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <aside className="hidden lg:block sticky top-32 self-start">
          <div className="glass rounded-2xl p-6 neon-glow">
            <div className="text-xs text-muted-text uppercase">Book Consultation for</div>
            <h3 className="font-display font-bold text-lg mt-1">{c.name}</h3>
            <div className="flex items-baseline gap-2 mt-3"><span className="font-stat text-3xl text-secondary">₹499</span><span className="text-xs text-muted-text">/ 45 mins</span></div>
            <Link to="/book" className="block text-center bg-coral text-white font-semibold py-3 rounded-full mt-4 hover:opacity-90">Book Now →</Link>
            <a href={`https://wa.me/919999999999?text=Hi%20I%20want%20to%20know%20about%20${encodeURIComponent(c.name)}`} className="flex items-center justify-center gap-2 text-secondary border border-secondary/40 py-3 rounded-full mt-3 text-sm font-semibold"><FaWhatsapp/> Chat on WhatsApp</a>
          </div>
        </aside>
      </div>
    </div>
  );
}
