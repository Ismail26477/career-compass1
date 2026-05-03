import { AnimatePresence, motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { X, ArrowRight } from "lucide-react";
import { useCompare } from "@/context/CompareContext";

export default function ComparisonBar() {
  const { selected, remove, clear } = useCompare();
  return (
    <AnimatePresence>
      {selected.length >= 2 && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", damping: 22 }}
          className="fixed bottom-0 left-0 right-0 z-30 px-3 pb-3 pointer-events-none"
        >
          <div className="max-w-5xl mx-auto pointer-events-auto glass rounded-2xl px-4 py-3 flex flex-wrap items-center gap-3 neon-glow">
            <span className="text-xs font-semibold text-muted-text uppercase tracking-wider">
              Compare ({selected.length})
            </span>
            <div className="flex flex-wrap gap-2 flex-1 min-w-0">
              {selected.map(c => (
                <span key={c.id} className="bg-violet/20 text-violet text-xs px-3 py-1.5 rounded-full flex items-center gap-2">
                  {c.name}
                  <button onClick={() => remove(c.id)} aria-label={`Remove ${c.name}`}><X size={12}/></button>
                </span>
              ))}
            </div>
            <button onClick={clear} className="text-xs text-muted-text hover:text-light-text">Clear</button>
            <Link to="/compare" className="bg-coral text-white text-sm font-semibold px-4 py-2.5 rounded-full flex items-center gap-1 hover:opacity-90 min-h-[40px]">
              Compare Now <ArrowRight size={14}/>
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
