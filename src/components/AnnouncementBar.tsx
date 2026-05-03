import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { X } from "lucide-react";

export default function AnnouncementBar() {
  const [open, setOpen] = useState(true);
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem("cc_announce_closed") === "1") setOpen(false);
  }, []);
  const close = () => {
    setOpen(false);
    sessionStorage.setItem("cc_announce_closed", "1");
  };
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="bg-secondary text-secondary-foreground text-[12px] sm:text-sm font-semibold relative overflow-hidden"
        >
          <div className="max-w-7xl mx-auto px-4 py-2 text-center pr-10">
            🎉 Free Webinar this Saturday! Limited seats —{" "}
            <Link to="/book" className="underline underline-offset-2 hover:opacity-80">
              Register Now →
            </Link>
          </div>
          <button
            onClick={close}
            aria-label="Close announcement"
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded hover:bg-black/10"
          >
            <X size={14} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
