import { Link } from "@tanstack/react-router";
import { Compass } from "lucide-react";
import { FaInstagram, FaYoutube, FaWhatsapp, FaLinkedin } from "react-icons/fa";
import { toast } from "sonner";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    toast.success("Subscribed! Check your inbox 📩");
    setEmail("");
  };
  return (
    <footer className="bg-darker dot-grid relative mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <Link to="/" className="flex items-center gap-2 font-display font-bold text-lg mb-3">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet to-secondary flex items-center justify-center">
              <Compass size={18} className="text-white"/>
            </span>
            CareerCompass
          </Link>
          <p className="text-sm text-muted-text leading-relaxed">
            India's most trusted career consulting platform for 12th science students and engineering aspirants.
          </p>
          <div className="flex gap-3 mt-5 text-muted-text">
            <a href="#" aria-label="Instagram" className="hover:text-violet"><FaInstagram size={18}/></a>
            <a href="#" aria-label="YouTube" className="hover:text-coral"><FaYoutube size={18}/></a>
            <a href="https://wa.me/919999999999" aria-label="WhatsApp" className="hover:text-secondary"><FaWhatsapp size={18}/></a>
            <a href="#" aria-label="LinkedIn" className="hover:text-violet"><FaLinkedin size={18}/></a>
          </div>
        </div>
        <div>
          <h4 className="font-display font-bold mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
          <ul className="space-y-2 text-sm text-muted-text">
            <li><Link to="/" className="hover:text-light-text">Home</Link></li>
            <li><Link to="/colleges" className="hover:text-light-text">Colleges</Link></li>
            <li><Link to="/compare" className="hover:text-light-text">Compare</Link></li>
            <li><Link to="/courses" className="hover:text-light-text">Courses</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display font-bold mb-4 text-sm uppercase tracking-wider">Resources</h4>
          <ul className="space-y-2 text-sm text-muted-text">
            <li><Link to="/blog" className="hover:text-light-text">Blog</Link></li>
            <li><Link to="/scholarships" className="hover:text-light-text">Scholarships</Link></li>
            <li><Link to="/about" className="hover:text-light-text">About</Link></li>
            <li><Link to="/contact" className="hover:text-light-text">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display font-bold mb-4 text-sm uppercase tracking-wider">Newsletter</h4>
          <p className="text-sm text-muted-text mb-3">Weekly tips for your college journey.</p>
          <form onSubmit={submit} className="flex gap-2">
            <input
              type="email" required
              value={email} onChange={e => setEmail(e.target.value)}
              placeholder="you@email.com"
              className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:border-violet outline-none"
            />
            <button className="bg-coral text-white text-xs font-semibold px-4 rounded-lg hover:opacity-90">Subscribe</button>
          </form>
        </div>
      </div>
      <div className="border-t border-white/5 py-5 text-center text-xs text-muted-text px-4">
        © {new Date().getFullYear()} CareerCompass. Made with ❤️ for Indian students.
      </div>
    </footer>
  );
}
