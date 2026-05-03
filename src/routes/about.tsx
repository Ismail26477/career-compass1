import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { mentors } from "@/data/mentors";
import { useCounterAnimation } from "@/hooks/useCounterAnimation";
import { FaLinkedin } from "react-icons/fa";
import { ChevronDown } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About CareerCompass — Our Story & Team" },
      { name: "description", content: "Founded in 2022, CareerCompass has guided 5000+ Indian students into the right engineering colleges." },
      { property: "og:title", content: "About CareerCompass" },
      { property: "og:description", content: "India's most trusted student consulting platform." },
    ],
  }),
  component: AboutPage,
});

function StatNum({n,s,l}:{n:number;s?:string;l:string}) {
  const {ref,value} = useCounterAnimation(n);
  return (
    <div className="text-center">
      <div className="font-stat text-4xl text-gradient"><span ref={ref}>{value.toLocaleString()}</span>{s}</div>
      <div className="text-xs text-muted-text uppercase tracking-wider mt-1">{l}</div>
    </div>
  );
}

function AboutPage() {
  return (
    <div className="pb-20">
      <section className="px-4 sm:px-6 py-16 sm:py-24 text-center relative overflow-hidden">
        <div className="absolute inset-0 gradient-mesh opacity-50"/>
        <div className="relative max-w-3xl mx-auto">
          <h1 className="font-display font-bold text-4xl sm:text-6xl tracking-tight">We Help Students Make the <span className="text-gradient">Right Choice</span></h1>
          <p className="text-muted-text mt-5 text-lg">Honest career consulting for 12th science students across India — built by people who care.</p>
          <ChevronDown className="mx-auto mt-12 text-muted-text animate-bounce" size={28}/>
        </div>
      </section>

      <section className="px-4 sm:px-6 py-12">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <div className="text-violet text-xs font-semibold uppercase tracking-[0.2em] mb-3">Our Story</div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl">Built by students. For students.</h2>
            <p className="text-muted-text mt-4 leading-relaxed">CareerCompass was founded in 2022 when our founders saw their younger siblings get misled by college agents and "free" counselors who were really just sales people for specific colleges.</p>
            <p className="text-muted-text mt-3 leading-relaxed">We started with one mission: give every Indian student honest, data-driven career guidance — without the hidden agendas.</p>
          </div>
          <div className="glass rounded-3xl p-8 grid grid-cols-2 gap-6">
            <StatNum n={5000} s="+" l="Students Guided"/>
            <StatNum n={98} s="%" l="Satisfaction"/>
            <StatNum n={4} l="States Covered"/>
            <StatNum n={45} s="K" l="Avg Scholarship Found"/>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 py-12">
        <div className="max-w-5xl mx-auto grid sm:grid-cols-2 gap-5">
          <div className="glass rounded-2xl p-7 hover:neon-glow transition">
            <div className="text-3xl">🎯</div>
            <h3 className="font-display font-bold text-xl mt-3">Our Mission</h3>
            <p className="text-muted-text mt-2 text-sm">Democratize career guidance for every Indian student — regardless of city, background, or budget.</p>
          </div>
          <div className="glass rounded-2xl p-7 hover:neon-glow transition">
            <div className="text-3xl">👁️</div>
            <h3 className="font-display font-bold text-xl mt-3">Our Vision</h3>
            <p className="text-muted-text mt-2 text-sm">Be India's most trusted student consulting platform by 2030 — known for honesty above all.</p>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 py-12">
        <div className="text-center mb-10">
          <div className="text-violet text-xs font-semibold uppercase tracking-[0.2em] mb-3">Team</div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl">Meet The Team</h2>
        </div>
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-5">
          {mentors.map((m,i)=>(
            <motion.div key={m.id} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*0.1}} className="glass rounded-2xl p-6 text-center">
              <div className="w-24 h-24 rounded-full mx-auto flex items-center justify-center font-display font-bold text-2xl text-white" style={{background:m.gradient}}>{m.initials}</div>
              <h3 className="font-display font-bold text-lg mt-4">{m.name}</h3>
              <div className="text-xs text-secondary">{m.designation}</div>
              <div className="flex flex-wrap justify-center gap-1.5 mt-3">{m.specs.map(s=><span key={s} className="text-[10px] px-2 py-0.5 rounded-full border border-white/10 text-muted-text">{s}</span>)}</div>
              <a href="#" aria-label="LinkedIn" className="mt-4 inline-flex text-violet hover:text-secondary"><FaLinkedin size={20}/></a>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="px-4 sm:px-6 py-16">
        <div className="text-center mb-10">
          <div className="text-violet text-xs font-semibold uppercase tracking-[0.2em] mb-3">Journey</div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl">Our Timeline</h2>
        </div>
        <div className="max-w-2xl mx-auto relative pl-10">
          <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-violet/30"/>
          {[
            {y:"2022",t:"Founded in Pune"},
            {y:"2023",t:"1000 students guided"},
            {y:"2024",t:"Expanded to 4 states"},
            {y:"2025",t:"5000+ students, 4.9⭐ rating"},
          ].map((x,i)=>(
            <motion.div key={x.y} initial={{opacity:0,x:-10}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{delay:i*0.1}} className="relative mb-6">
              <div className="absolute -left-10 top-0 w-8 h-8 rounded-full bg-violet text-white text-xs font-stat flex items-center justify-center">{x.y.slice(2)}</div>
              <div className="glass rounded-xl p-4">
                <div className="font-stat text-lg text-violet">{x.y}</div>
                <div className="text-sm">{x.t}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="px-4 sm:px-6">
        <div className="max-w-4xl mx-auto rounded-3xl p-10 text-center text-white" style={{background:"linear-gradient(135deg,#6C63FF,#00D4AA)"}}>
          <h2 className="font-display font-bold text-3xl">Start Your Journey With Us</h2>
          <Link to="/book" className="inline-flex mt-5 bg-dark px-6 py-3 rounded-full font-semibold">Book a Session →</Link>
        </div>
      </section>
    </div>
  );
}
