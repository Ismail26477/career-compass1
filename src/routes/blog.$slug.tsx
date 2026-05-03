import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { blogPosts } from "@/data/blogPosts";
import { ArrowRight, Copy } from "lucide-react";
import { FaWhatsapp, FaXTwitter } from "react-icons/fa6";
import { toast } from "sonner";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const p = blogPosts.find(x => x.slug === params.slug);
    if (!p) throw notFound();
    return p;
  },
  head: ({ loaderData }) => ({
    meta: loaderData ? [
      { title: `${loaderData.title} | CareerCompass Blog` },
      { name: "description", content: loaderData.excerpt },
      { property: "og:title", content: loaderData.title },
      { property: "og:description", content: loaderData.excerpt },
    ] : [],
  }),
  notFoundComponent: () => <div className="p-10 text-center">Article not found. <Link to="/blog" className="text-violet underline">Back to blog</Link></div>,
  component: BlogDetailPage,
});

function BlogDetailPage() {
  const p = Route.useLoaderData() as import("@/data/blogPosts").BlogPost;
  const related = blogPosts.filter(x => x.id !== p.id).slice(0,3);
  const headings = p.content.split("\n").filter(l => l.startsWith("## ")).map(l => l.replace("## ",""));

  return (
    <article className="px-4 sm:px-6 py-12 pb-20 max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-[1fr_280px] gap-10">
        <div>
          <span className="inline-block px-3 py-1 bg-violet/20 text-violet text-xs font-semibold rounded-full uppercase">{p.category}</span>
          <h1 className="font-display font-bold text-3xl sm:text-5xl mt-4 leading-tight">{p.title}</h1>
          <div className="flex items-center gap-3 mt-5 text-sm text-muted-text">
            <span className="w-9 h-9 rounded-full bg-violet/30 flex items-center justify-center text-xs font-bold text-violet">{p.authorInitials}</span>
            <span className="text-light-text">{p.author}</span>·<span>{p.date}</span>·<span>{p.readTime}</span>
          </div>
          <div className="h-56 sm:h-72 rounded-2xl mt-6" style={{background:p.gradient}}/>
          <div className="prose prose-invert max-w-none mt-8 text-light-text">
            {p.content.split("\n").map((line, i) => {
              if (line.startsWith("## ")) return <h2 key={i} className="font-display font-bold text-2xl mt-8 mb-3">{line.slice(3)}</h2>;
              if (line.startsWith("> ")) return <blockquote key={i} className="border-l-4 border-violet pl-4 italic text-muted-text my-4">{line.slice(2)}</blockquote>;
              if (line.startsWith("- ")) return <li key={i} className="ml-6 list-disc text-muted-text">{line.slice(2)}</li>;
              if (/^\d+\. /.test(line)) return <li key={i} className="ml-6 list-decimal text-muted-text">{line.replace(/^\d+\. /,"")}</li>;
              if (line.trim()) return <p key={i} className="text-muted-text leading-relaxed my-3">{line}</p>;
              return null;
            })}
          </div>
          <div className="flex gap-3 mt-8 pt-6 border-t border-white/5">
            <a href={`https://wa.me/?text=${encodeURIComponent(p.title)}`} className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 text-sm hover:border-secondary"><FaWhatsapp/> Share</a>
            <a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(p.title)}`} className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 text-sm hover:border-violet"><FaXTwitter/> Tweet</a>
            <button onClick={()=>{navigator.clipboard?.writeText(location.href);toast.success("Link copied! 🔗");}} className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 text-sm hover:border-coral"><Copy size={14}/> Copy</button>
          </div>
        </div>

        <aside className="space-y-6">
          <div className="glass rounded-2xl p-5 sticky top-24">
            <div className="text-xs font-semibold uppercase text-muted-text mb-3">Table of Contents</div>
            <ul className="space-y-2 text-sm">
              {headings.map(h => <li key={h}><a href={`#${h}`} className="text-muted-text hover:text-violet">{h}</a></li>)}
            </ul>
          </div>
          <div className="rounded-2xl p-6 text-white" style={{background:"linear-gradient(135deg,#FF6B6B,#6C63FF)"}}>
            <div className="font-display font-bold text-lg">Need 1-on-1 help?</div>
            <p className="text-sm text-white/80 mt-1">Talk to our experts about your situation.</p>
            <Link to="/book" className="mt-4 inline-flex bg-dark px-4 py-2 rounded-full text-sm font-semibold">Book a Session →</Link>
          </div>
          <div className="glass rounded-2xl p-5">
            <div className="text-xs font-semibold uppercase text-muted-text mb-3">Popular</div>
            <ul className="space-y-3 text-sm">
              {blogPosts.slice(0,3).map(x => <li key={x.id}><Link to="/blog/$slug" params={{slug:x.slug}} className="hover:text-violet">{x.title}</Link></li>)}
            </ul>
          </div>
        </aside>
      </div>

      <div className="mt-16">
        <h3 className="font-display font-bold text-2xl mb-6">Related Articles</h3>
        <div className="grid md:grid-cols-3 gap-5">
          {related.map(b=>(
            <Link to="/blog/$slug" params={{slug:b.slug}} key={b.id} className="glass rounded-2xl overflow-hidden hover:neon-glow transition">
              <div className="h-32" style={{background:b.gradient}}/>
              <div className="p-4">
                <span className="text-[10px] font-semibold text-violet uppercase">{b.category}</span>
                <div className="font-display font-bold mt-2 line-clamp-2">{b.title}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-16 rounded-3xl p-8 text-center text-white" style={{background:"linear-gradient(135deg,#6C63FF,#00D4AA)"}}>
        <h3 className="font-display font-bold text-2xl">Need Personal Guidance? Book a Session Today</h3>
        <Link to="/book" className="inline-flex bg-dark mt-5 px-6 py-3 rounded-full font-semibold">Book Now <ArrowRight size={16} className="ml-2"/></Link>
      </div>
    </article>
  );
}
