import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { toast } from "sonner";

export default function LeadCaptureModal() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem("cc_popup_shown") === "1") return;
    const t = setTimeout(() => {
      setOpen(true);
      sessionStorage.setItem("cc_popup_shown", "1");
    }, 8000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;
    toast.success("✅ We'll call you within 24 hours!");
    setOpen(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setOpen(false)}
          role="dialog" aria-modal="true" aria-label="Free guidance offer"
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.85, opacity: 0 }}
            transition={{ type: "spring", damping: 20 }}
            onClick={e => e.stopPropagation()}
            className="glass rounded-2xl p-6 sm:p-8 max-w-md w-full relative neon-glow"
          >
            <button onClick={() => setOpen(false)} aria-label="Close" className="absolute top-3 right-3 p-1 rounded hover:bg-white/10"><X size={18}/></button>
            <h3 className="font-display text-2xl font-bold mb-2">🎯 Not sure which college to pick?</h3>
            <p className="text-sm text-muted-text mb-5">Get a FREE 15-minute call with our expert. No obligations.</p>
            <form onSubmit={submit} className="flex flex-col gap-3">
              <div className={`float-label ${name ? "has-value" : ""}`}>
                <input value={name} onChange={e => setName(e.target.value)} placeholder=" " required autoFocus />
                <label>Your Name</label>
              </div>
              <div className={`float-label ${phone ? "has-value" : ""}`}>
                <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder=" " required />
                <label>Phone Number</label>
              </div>
              <button className="bg-coral text-white font-semibold py-3 rounded-xl hover:opacity-90 mt-2">Get Free Call →</button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
