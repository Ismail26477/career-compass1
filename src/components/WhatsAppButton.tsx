import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppButton() {
  const msg = encodeURIComponent("Hi CareerCompass, I'd like to know more about your career consulting sessions.");
  return (
    <motion.a
      href={`https://wa.me/919999999999?text=${msg}`}
      target="_blank" rel="noreferrer"
      aria-label="Chat on WhatsApp"
      initial={{ scale: 0, y: 100 }}
      animate={{ scale: 1, y: 0 }}
      transition={{ type: "spring", damping: 12, stiffness: 200, delay: 1.2 }}
      whileHover={{ scale: 1.1 }}
      className="fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg shadow-green-500/30"
    >
      <FaWhatsapp size={28}/>
    </motion.a>
  );
}
