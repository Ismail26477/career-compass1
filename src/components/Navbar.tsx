import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Compass } from "lucide-react";
import { FaInstagram, FaYoutube, FaWhatsapp, FaLinkedin } from "react-icons/fa";

const links = [
  { to: "/", label: "Home" },
  { to: "/colleges", label: "Colleges" },
  { to: "/compare", label: "Compare" },
  { to: "/courses", label: "Courses" },
  { to: "/blog", label: "Blog" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const path = useRouterState({ select: s => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [path]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled ? "glass-strong" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 -ml-2 rounded-lg hover:bg-white/5 min-h-[44px] min-w-[44px] flex items-center justify-center"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
          >
            <Menu size={22} />
          </button>

          <Link to="/" className="flex items-center gap-2 font-display font-bold text-lg">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet to-secondary flex items-center justify-center">
              <Compass size={18} className="text-white" />
            </span>
            <span className="hidden sm:inline">CareerCompass</span>
            <span className="sm:hidden text-base">CareerCompass</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1 text-sm">
            {links.map(l => (
              <Link
                key={l.to}
                to={l.to}
                activeProps={{ className: "text-light-text bg-white/5" }}
                inactiveProps={{ className: "text-muted-text hover:text-light-text" }}
                className="px-3 py-2 rounded-lg transition"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <Link
            to="/book"
            className="bg-coral text-white text-xs sm:text-sm font-semibold px-3 sm:px-5 py-2.5 rounded-full pulse-ring hover:opacity-90 transition min-h-[40px] flex items-center"
          >
            Book Session
          </Link>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-50 md:hidden"
              onClick={() => setOpen(false)}
            />
            <motion.aside
              initial={{ x: -300 }} animate={{ x: 0 }} exit={{ x: -300 }}
              transition={{ type: "spring", damping: 24, stiffness: 240 }}
              className="fixed top-0 left-0 bottom-0 w-[78%] max-w-xs bg-dark z-50 md:hidden flex flex-col"
            >
              <div className="flex items-center justify-between px-5 h-16 border-b border-white/10">
                <span className="font-display font-bold">Menu</span>
                <button onClick={() => setOpen(false)} aria-label="Close menu" className="p-2"><X size={20} /></button>
              </div>
              <nav className="flex-1 flex flex-col gap-1 p-4">
                {links.map(l => (
                  <Link
                    key={l.to}
                    to={l.to}
                    activeProps={{ className: "bg-violet/20 text-light-text" }}
                    inactiveProps={{ className: "text-muted-text hover:bg-white/5" }}
                    className="px-4 py-3 rounded-xl text-base font-medium"
                  >
                    {l.label}
                  </Link>
                ))}
              </nav>
              <div className="flex items-center justify-around p-5 border-t border-white/10 text-muted-text">
                <a href="#" aria-label="Instagram" className="hover:text-violet"><FaInstagram size={20}/></a>
                <a href="#" aria-label="YouTube" className="hover:text-coral"><FaYoutube size={20}/></a>
                <a href="https://wa.me/919999999999" aria-label="WhatsApp" className="hover:text-secondary"><FaWhatsapp size={20}/></a>
                <a href="#" aria-label="LinkedIn" className="hover:text-violet"><FaLinkedin size={20}/></a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
