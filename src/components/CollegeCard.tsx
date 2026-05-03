import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Star, Plus, Check, MapPin } from "lucide-react";
import type { College } from "@/data/colleges";
import { useCompare } from "@/context/CompareContext";
import { toast } from "sonner";

export default function CollegeCard({ college, index = 0 }: { college: College; index?: number }) {
  const { toggle, isSelected } = useCompare();
  const selected = isSelected(college.id);

  const handleCompare = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!selected) toast.success(`${college.name} added to compare!`);
    toggle(college);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -8 }}
      className="glass rounded-2xl overflow-hidden hover:neon-glow transition-shadow group flex flex-col"
    >
      <div
        className="h-32 sm:h-36 relative flex items-center justify-center"
        style={{ background: college.heroGradient }}
      >
        <span className="font-display font-bold text-4xl text-white/90">{college.initials}</span>
        {college.isVerified && (
          <span className="absolute top-2 right-2 bg-secondary/90 text-secondary-foreground text-[10px] font-bold px-2 py-1 rounded-full">✓ VERIFIED</span>
        )}
      </div>
      <div className="p-4 sm:p-5 flex flex-col gap-3 flex-1">
        <div>
          <h3 className="font-display font-bold text-lg leading-tight">{college.name}</h3>
          <div className="flex items-center gap-1 text-xs text-muted-text mt-1">
            <MapPin size={12} /> {college.location}
          </div>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <div className="flex items-center gap-1">
            <Star size={14} className="fill-yellow-400 text-yellow-400" />
            <span className="font-semibold">{college.reviews.rating}</span>
            <span className="text-muted-text">({college.reviews.count})</span>
          </div>
          <span className="px-2 py-1 rounded-full bg-secondary/15 text-secondary text-[11px] font-semibold">
            ₹{college.placement.avgPackage} LPA avg
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {college.courses.slice(0, 3).map(c => (
            <span key={c.name} className="text-[10px] px-2 py-1 rounded-full border border-white/10 text-muted-text">
              {c.name.split(" ")[0]}
            </span>
          ))}
        </div>
        <div className="flex gap-2 mt-auto pt-2">
          <Link
            to="/colleges/$slug"
            params={{ slug: college.slug }}
            className="flex-1 text-center text-xs font-semibold px-3 py-2.5 rounded-lg bg-violet text-white hover:opacity-90 transition min-h-[44px] flex items-center justify-center"
          >
            View Details
          </Link>
          <button
            onClick={handleCompare}
            aria-label={selected ? "Remove from compare" : "Add to compare"}
            className={`text-xs font-semibold px-3 py-2.5 rounded-lg transition min-h-[44px] flex items-center gap-1 ${
              selected ? "bg-secondary text-secondary-foreground neon-glow-teal" : "border border-white/15 text-light-text hover:border-violet"
            }`}
          >
            {selected ? <><Check size={14}/> Added</> : <><Plus size={14}/> Compare</>}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
