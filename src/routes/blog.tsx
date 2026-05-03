import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search, ArrowRight } from "lucide-react";
import { blogPosts } from "@/data/blogPosts";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog — Expert Career Guidance | CareerCompass" },
      { name: "description", content: "Read expert articles on engineering admissions, scholarships, exams, and career planning." },
      { property: "og:title", content: "CareerCompass Blog" },
      { property: "og:description", content: "Practical guidance for 12th science students and engineering aspirants." },
    ],
  }),
  component: BlogPage,
});

const cats = ["All","Admission Tips","Scholarships","Engineering","Career","Exams"];

function BlogPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [shown, setShown] = useState(6);
  const filtered = useMemo(()=>blogPosts.filter(p=>(cat==="All"||p.category===cat)&&p.title.toLowerCase().includes(q.toLowerCase())),[q,cat]);

  return (
    <div className="px-4 sm:px-6 py-12 pb-20">
      <section className="text-center max-w-3xl mx-auto mb-10 relative">
        <div className="text-violet text-xs font-semibold uppercase tracking-[0.2em] mb-3">Blog</div>
        <h1 className="font-display font-bold text-3xl sm:text-5xl">Expert Guidance for Your <span className="text-gradient">Journey</span></h1>
        <div className="mt-6 max-w-md mx-auto glass rounded-full flex items-center gap-2 px-4 py-2.5">
          <Search size={18} className="text-muted-text"/>
          <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search articles..." className="bg-transparent outline-none flex-1 text-sm"/>
        </div>
      </section>

      <div className="max-w-6xl mx-auto mb-8 flex flex-wrap justify-center gap-2">
        {cats.map(t => (
          <button key={t} onClick={()=>setCat(t)} className={`relative px-4 py-2 rounded-full text-sm font-semibold min-h-[40px] ${cat===t?"text-light-text":"text-muted-text"}`}>
            {t}
            {cat===t && <motion.div layoutId="bptab" className="absolute inset-0 bg-violet/20 border border-violet rounded-full -z-10"/>}
          </button>
        ))}
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.slice(0,shown).map((b,i)=>(
          <motion.article key={b.id} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:i*0.05}} whileHover={{y:-6}} className="glass rounded-2xl overflow-hidden">
            <div className="h-40" style={{background:b.gradient}}/>
            <div className="p-5">
              <span className="inline-block px-2 py-1 bg-violet/20 text-violet text-[10px] font-semibold rounded-full uppercase">{b.category}</span>
              <h3 className="font-display font-bold text-lg mt-3 leading-tight line-clamp-2">{b.title}</h3>
              <p className="text-sm text-muted-text mt-2 line-clamp-3">{b.excerpt}</p>
              <div className="flex items-center gap-2 mt-4 text-xs text-muted-text">
                <span className="w-7 h-7 rounded-full bg-violet/30 flex items-center justify-center text-[10px] font-bold text-violet">{b.authorInitials}</span>
                <span>{b.author}</span>·<span>{b.date}</span>·<span>{b.readTime}</span>
              </div>
              <Link to="/blog/$slug" params={{slug:b.slug}} className="mt-4 text-violet text-sm font-semibold inline-flex items-center gap-1">Read More <ArrowRight size={14}/></Link>
            </div>
          </motion.article>
        ))}
      </div>
      {shown < filtered.length && (
        <div className="text-center mt-10">
          <button onClick={()=>setShown(s=>s+3)} className="border border-white/15 hover:border-violet px-6 py-3 rounded-full font-semibold">Load More</button>
        </div>
      )}
    </div>
  );
}
