import { createFileRoute } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { useState } from "react";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact CareerCompass — Get In Touch" },
      { name: "description", content: "Reach out to the CareerCompass team via WhatsApp, email, or our contact form." },
      { property: "og:title", content: "Contact CareerCompass" },
      { property: "og:description", content: "We'd love to hear from you." },
    ],
  }),
  component: ContactPage,
});

type Form = { name: string; email: string; phone: string; subject: string; message: string };

function ContactPage() {
  const { register, handleSubmit, reset, formState:{errors,isSubmitSuccessful} } = useForm<Form>();
  const [sent, setSent] = useState(false);
  const onSubmit = (_d: Form) => {
    setSent(true);
    toast.success("Message sent! We'll reply within 24 hours. ✉️");
    reset();
    setTimeout(()=>setSent(false), 4000);
  };
  return (
    <div className="px-4 sm:px-6 py-12 pb-20">
      <section className="text-center max-w-2xl mx-auto mb-10">
        <div className="text-violet text-xs font-semibold uppercase tracking-[0.2em] mb-3">Contact</div>
        <h1 className="font-display font-bold text-3xl sm:text-5xl">Talk to <span className="text-gradient">Us</span></h1>
        <p className="text-muted-text mt-3">We reply within 24 hours, every day.</p>
      </section>

      <div className="max-w-6xl mx-auto grid lg:grid-cols-[1.1fr_0.9fr] gap-6">
        <motion.form initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} onSubmit={handleSubmit(onSubmit)} className={`glass rounded-2xl p-6 sm:p-8 space-y-4 ${Object.keys(errors).length?"shake":""}`}>
          {[
            {n:"name",l:"Name",t:"text"},
            {n:"email",l:"Email",t:"email"},
            {n:"phone",l:"Phone",t:"tel"},
          ].map(f=>(
            <div key={f.n} className="float-label">
              <input {...register(f.n as any,{required:true})} type={f.t} placeholder=" "/>
              <label>{f.l}</label>
            </div>
          ))}
          <div className="float-label has-value">
            <select {...register("subject")} defaultValue="General"><option>General</option><option>Booking Help</option><option>Partnership</option><option>Feedback</option></select>
            <label>Subject</label>
          </div>
          <div className="float-label">
            <textarea {...register("message",{required:true})} placeholder=" "/>
            <label>Message</label>
          </div>
          <button className={`w-full font-semibold py-3 rounded-full transition ${sent?"bg-secondary text-secondary-foreground":"bg-coral text-white"}`}>
            {sent ? "✓ Sent!" : "Send Message →"}
          </button>
        </motion.form>

        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.1}} className="space-y-4">
          <div className="glass rounded-2xl p-6 space-y-4">
            <a href="https://wa.me/919999999999" className="flex items-center gap-3 text-sm hover:text-secondary"><FaWhatsapp className="text-secondary" size={20}/> +91 99999 99999</a>
            <a href="mailto:hello@careercompass.in" className="flex items-center gap-3 text-sm hover:text-violet"><Mail size={18} className="text-violet"/> hello@careercompass.in</a>
            <div className="flex items-center gap-3 text-sm"><MapPin size={18} className="text-coral"/> Pune, Maharashtra, India</div>
            <div className="flex items-center gap-3 text-sm"><Clock size={18} className="text-secondary"/> Mon–Sat, 9 AM – 7 PM</div>
          </div>
          <div className="glass rounded-2xl h-56 flex items-center justify-center text-muted-text relative overflow-hidden">
            <div className="absolute inset-0 grid-bg opacity-50"/>
            <a href="https://maps.google.com/?q=Pune" target="_blank" rel="noreferrer" className="relative z-10 text-violet hover:underline font-semibold">📍 Find us on Google Maps →</a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
