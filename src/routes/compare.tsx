import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Plus, Mail, Share2, Printer } from "lucide-react";
import { colleges, type College } from "@/data/colleges";
import { useCompare } from "@/context/CompareContext";
import { toast } from "sonner";

export const Route = createFileRoute("/compare")({
  head: () => ({
    meta: [
      { title: "Compare Engineering Colleges Side by Side — CareerCompass" },
      { name: "description", content: "Compare up to 4 engineering colleges side by side. Fees, placements, facilities, and more." },
      { property: "og:title", content: "College Comparison Tool — CareerCompass" },
      { property: "og:description", content: "Make data-driven college decisions with our side-by-side comparison." },
    ],
  }),
  component: ComparePage,
});

function RadarChart({ items }: { items: { name: string; values: number[]; color: string }[] }) {
  const labels = ["Fees","Placement","Facilities","Faculty","Industry"];
  const cx = 150, cy = 150, r = 110;
  const angle = (i: number) => -Math.PI/2 + (i * 2*Math.PI)/labels.length;
  const point = (i: number, v: number) => [cx + Math.cos(angle(i)) * r * (v/10), cy + Math.sin(angle(i)) * r * (v/10)];
  return (
    <svg viewBox="0 0 300 300" className="w-full max-w-sm mx-auto">
      {[2,4,6,8,10].map(level => (
        <polygon key={level} fill="none" stroke="rgba(255,255,255,0.1)" points={labels.map((_,i) => {
          const [x,y] = point(i, level); return `${x},${y}`;
        }).join(" ")}/>
      ))}
      {labels.map((l,i)=>{
        const [x,y] = point(i, 11.5);
        return <text key={l} x={x} y={y} textAnchor="middle" className="fill-muted-text text-[10px] font-display">{l}</text>;
      })}
      {items.map(it=>(
        <polygon key={it.name} fill={it.color+"33"} stroke={it.color} strokeWidth="2"
          points={it.values.map((v,i)=>{const [x,y]=point(i,v);return `${x},${y}`;}).join(" ")}/>
      ))}
    </svg>
  );
}

function ComparePage() {
  const { selected: ctxSelected } = useCompare();
  const [picks, setPicks] = useState<(College | null)[]>(() => {
    const initial = ctxSelected.slice(0, 4);
    while (initial.length < 2) initial.push(null as any);
    return initial as any;
  });

  const updatePick = (i: number, slug: string) => {
    const c = colleges.find(x=>x.slug===slug) || null;
    setPicks(p => { const n = [...p]; n[i] = c; return n; });
  };
  const addSlot = () => picks.length < 4 && setPicks(p => [...p, null]);

  const real = picks.filter(Boolean) as College[];

  const winnerIdx = useMemo(() => {
    if (real.length < 2) return -1;
    const scores = real.map(c => c.placement.percentage * 1000 - c.fees.min/100);
    return scores.indexOf(Math.max(...scores));
  }, [real]);

  const rows = useMemo(() => real.length === 0 ? [] : [
    { l: "Annual Fees", values: real.map(c => `₹${(c.fees.min/1000).toFixed(0)}–${(c.fees.max/1000).toFixed(0)}K`), best: real.map(c=>c.fees.min).indexOf(Math.min(...real.map(c=>c.fees.min))) },
    { l: "Courses", values: real.map(c => c.courses.length + " courses"), best: -1 },
    { l: "Placement %", values: real.map(c => c.placement.percentage + "%"), best: real.map(c=>c.placement.percentage).indexOf(Math.max(...real.map(c=>c.placement.percentage))) },
    { l: "Avg Package", values: real.map(c => `₹${c.placement.avgPackage} LPA`), best: real.map(c=>c.placement.avgPackage).indexOf(Math.max(...real.map(c=>c.placement.avgPackage))) },
    { l: "Highest Package", values: real.map(c => `₹${c.placement.highestPackage} LPA`), best: real.map(c=>c.placement.highestPackage).indexOf(Math.max(...real.map(c=>c.placement.highestPackage))) },
    { l: "Location", values: real.map(c => c.city), best: -1 },
    { l: "NAAC Grade", values: real.map(c => c.naacGrade), best: -1 },
    { l: "NBA Accredited", values: real.map(c => c.nbaAccredited ? "✓" : "—"), best: -1 },
    { l: "Facilities", values: real.map(c => "⭐ " + c.facilitiesRating), best: real.map(c=>c.facilitiesRating).indexOf(Math.max(...real.map(c=>c.facilitiesRating))) },
    { l: "Difficulty", values: real.map(c => c.difficulty), best: -1 },
    { l: "Scholarship", values: real.map(c => c.scholarship ? "Available" : "—"), best: -1 },
  ], [real]);

  const colors = ["#6C63FF","#00D4AA","#FF6B6B","#FFB23F"];

  return (
    <div className="px-4 sm:px-6 py-12 pb-32">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="text-violet text-xs font-semibold uppercase tracking-[0.2em] mb-3">Compare</div>
          <h1 className="font-display font-bold text-3xl sm:text-5xl">Compare Colleges Side by Side</h1>
          <p className="text-muted-text mt-3">Select up to 4 colleges and see every detail compared.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {picks.map((p, i) => (
            <div key={i} className="glass rounded-xl p-3">
              <select value={p?.slug || ""} onChange={e=>updatePick(i, e.target.value)} className="w-full bg-transparent outline-none text-sm py-2">
                <option value="" className="bg-card-dark">Select college #{i+1}</option>
                {colleges.map(c => <option key={c.id} value={c.slug} className="bg-card-dark">{c.name} — {c.city}</option>)}
              </select>
            </div>
          ))}
          {picks.length < 4 && (
            <button onClick={addSlot} className="glass rounded-xl p-3 text-sm text-muted-text hover:text-violet flex items-center justify-center gap-1 min-h-[44px]"><Plus size={16}/> Add College</button>
          )}
        </div>

        {real.length < 2 ? (
          <div className="glass rounded-2xl p-12 text-center text-muted-text">Select at least 2 colleges to compare.</div>
        ) : (
          <>
            <div className="glass rounded-2xl overflow-x-auto no-scrollbar">
              <table className="w-full text-sm min-w-[600px]">
                <thead>
                  <tr className="bg-violet/10">
                    <th className="text-left p-4 sticky left-0 bg-card-dark z-10 min-w-[140px]">Metric</th>
                    {real.map((c,i)=>(
                      <th key={c.id} className={`p-4 text-center min-w-[140px] ${winnerIdx===i?"text-secondary":""}`}>
                        {c.name}
                        {winnerIdx===i && <div className="text-[9px] mt-1 px-2 py-0.5 rounded-full bg-secondary/20 inline-block neon-glow-teal">★ BEST CHOICE</div>}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r, ri) => (
                    <tr key={r.l} className="border-t border-white/5">
                      <td className="p-4 sticky left-0 bg-card-dark text-muted-text font-medium">{r.l}</td>
                      {r.values.map((v,vi)=>(
                        <td key={vi} className={`p-4 text-center ${r.best===vi?"text-secondary font-bold bg-secondary/5":""}`}>{v}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid lg:grid-cols-2 gap-6 mt-8">
              <div className="glass rounded-2xl p-6">
                <h3 className="font-display font-bold mb-4">Spider Comparison</h3>
                <RadarChart items={real.map((c,i)=>({
                  name: c.name, color: colors[i],
                  values: [c.scoreFees, c.placement.percentage/10, c.scoreFacilities, c.scoreFaculty, c.scoreIndustry],
                }))}/>
                <div className="flex flex-wrap gap-3 mt-4 justify-center">
                  {real.map((c,i)=><div key={c.id} className="flex items-center gap-1.5 text-xs"><span className="w-3 h-3 rounded-full" style={{background:colors[i]}}/>{c.name}</div>)}
                </div>
              </div>
              <div className="glass rounded-2xl p-6 flex flex-col gap-3">
                <h3 className="font-display font-bold">Share This Comparison</h3>
                <button onClick={()=>{const subj="Compare colleges - CareerCompass";location.href=`mailto:?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(real.map(c=>c.name).join(" vs "))}`;}} className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 text-left"><Mail className="text-violet"/> Email this comparison</button>
                <button onClick={()=>{navigator.clipboard?.writeText(location.href);toast.success("Link copied! 🔗");}} className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 text-left"><Share2 className="text-secondary"/> Copy link</button>
                <button onClick={()=>window.print()} className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 text-left no-print"><Printer className="text-coral"/> Print friendly view</button>
              </div>
            </div>
          </>
        )}

        <motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="mt-12 text-center rounded-3xl p-8 sm:p-10 text-white" style={{background:"linear-gradient(135deg,#FF6B6B,#6C63FF)"}}>
          <h3 className="font-display font-bold text-2xl sm:text-3xl">Still confused? Book a 1-on-1 session with our expert</h3>
          <Link to="/book" className="inline-flex bg-dark text-white font-semibold px-6 py-3 rounded-full mt-5">Book Consultation →</Link>
        </motion.div>
      </div>
    </div>
  );
}
