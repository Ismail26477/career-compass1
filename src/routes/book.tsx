import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import confetti from "canvas-confetti";
import { Check, ArrowLeft, ArrowRight, Target, GraduationCap, Trophy, Lock, MessageCircle, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/book")({
  head: () => ({
    meta: [
      { title: "Book a Career Consultation — CareerCompass" },
      { name: "description", content: "Book a 1-on-1 career consultation with India's top engineering counselors. Starting at ₹199." },
      { property: "og:title", content: "Book Expert Career Guidance" },
      { property: "og:description", content: "Pick a session, choose a slot, and get personalized guidance." },
    ],
  }),
  component: BookPage,
});

const types = [
  { id: "career", icon: Target, name: "Career Guidance", price: 299, desc: "Best for students unsure about stream or career path" },
  { id: "college", icon: GraduationCap, name: "College Selection", price: 499, desc: "Compare colleges and choose the right one for your profile" },
  { id: "scholar", icon: Trophy, name: "Scholarship Hunt", price: 199, desc: "Find hidden scholarships that match your profile" },
];

function genCalendar() {
  const days: { date: Date; available: boolean; past: boolean; today: boolean }[] = [];
  const today = new Date(); today.setHours(0,0,0,0);
  const start = new Date(today.getFullYear(), today.getMonth(), 1);
  const offset = (start.getDay() + 6) % 7;
  for (let i = 0; i < offset; i++) days.push(null as any);
  const lastDay = new Date(today.getFullYear(), today.getMonth()+1, 0).getDate();
  for (let d = 1; d <= lastDay; d++) {
    const date = new Date(today.getFullYear(), today.getMonth(), d);
    days.push({ date, available: date >= today, past: date < today, today: date.getTime() === today.getTime() });
  }
  return days;
}

const slots = ["9:00 AM","10:00 AM","11:00 AM","12:00 PM","2:00 PM","3:00 PM","4:00 PM","5:00 PM"];
const soldOut = ["10:00 AM","3:00 PM"];

function BookPage() {
  const [step, setStep] = useState(1);
  const [type, setType] = useState<string>("");
  const [date, setDate] = useState<Date | null>(null);
  const [slot, setSlot] = useState("");
  const [done, setDone] = useState(false);
  const { register, handleSubmit, formState: { errors }, getValues } = useForm<{name:string;phone:string;email:string;pct:string;board:string;notes:string}>();
  const days = genCalendar();
  const selected = types.find(t => t.id === type);

  const next = () => setStep(s => Math.min(4, s+1));
  const prev = () => setStep(s => Math.max(1, s-1));

  const onSubmit = (_data: any) => next();

  const pay = () => {
    setDone(true);
    confetti({ particleCount: 150, spread: 80, origin: { y: 0.5 } });
  };

  if (done) {
    const v = getValues();
    return (
      <div className="px-4 py-16 max-w-xl mx-auto text-center">
        <motion.div initial={{scale:0}} animate={{scale:1}} transition={{type:"spring",damping:14}} className="w-24 h-24 mx-auto rounded-full bg-secondary/15 flex items-center justify-center neon-glow-teal">
          <svg width="50" height="50" viewBox="0 0 50 50">
            <motion.path d="M10 25 L22 37 L40 14" fill="none" stroke="#00D4AA" strokeWidth="4" strokeLinecap="round" strokeDasharray="60" initial={{strokeDashoffset:60}} animate={{strokeDashoffset:0}} transition={{duration:0.7}}/>
          </svg>
        </motion.div>
        <h1 className="font-display font-bold text-3xl mt-6">You're booked! 🎉</h1>
        <div className="glass rounded-2xl p-6 mt-6 text-left text-sm">
          <div className="grid grid-cols-2 gap-3">
            <div><div className="text-muted-text text-xs">Booking ID</div><div>CC-{Date.now().toString().slice(-6)}</div></div>
            <div><div className="text-muted-text text-xs">Date</div><div>{date?.toDateString()}</div></div>
            <div><div className="text-muted-text text-xs">Time</div><div>{slot}</div></div>
            <div><div className="text-muted-text text-xs">Amount</div><div>₹{selected?.price}</div></div>
            <div className="col-span-2"><div className="text-muted-text text-xs">Name</div><div>{v.name}</div></div>
          </div>
        </div>
        <p className="text-xs text-muted-text mt-3">💡 Save this as a screenshot. Check WhatsApp for the meeting link.</p>
        <div className="flex gap-3 mt-6 justify-center">
          <button onClick={()=>{setDone(false);setStep(1);setType("");setDate(null);setSlot("");}} className="border border-white/15 px-5 py-3 rounded-full font-semibold">Book Another</button>
          <Link to="/" className="bg-violet text-white px-5 py-3 rounded-full font-semibold">Go to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 sm:px-6 py-12 pb-20 max-w-3xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="font-display font-bold text-3xl sm:text-4xl">Book Your Session</h1>
        <p className="text-muted-text mt-2 text-sm">Step {step} of 4</p>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden mb-10">
        <motion.div className="h-full bg-gradient-to-r from-violet to-secondary" initial={{width:0}} animate={{width:`${step*25}%`}}/>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={step} initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-20}}>
          {step === 1 && (
            <div className="space-y-3">
              {types.map(t => {
                const on = type === t.id;
                return (
                  <button key={t.id} onClick={()=>setType(t.id)} className={`w-full text-left glass rounded-2xl p-5 flex items-center gap-4 transition ${on?"border-2 border-violet neon-glow":"border border-white/5"}`}>
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${on?"bg-violet text-white":"bg-white/5 text-violet"}`}><t.icon size={22}/></div>
                    <div className="flex-1">
                      <div className="font-display font-bold flex items-center gap-2">{t.name} {on && <Check size={16} className="text-secondary"/>}</div>
                      <div className="text-xs text-muted-text mt-0.5">{t.desc}</div>
                    </div>
                    <div className="font-stat text-2xl text-secondary">₹{t.price}</div>
                  </button>
                );
              })}
            </div>
          )}

          {step === 2 && (
            <div>
              <div className="glass rounded-2xl p-5">
                <div className="font-display font-bold mb-4">{new Date().toLocaleString("en-IN",{month:"long",year:"numeric"})}</div>
                <div className="grid grid-cols-7 gap-1 text-center text-[10px] text-muted-text mb-2">
                  {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(d=><div key={d}>{d}</div>)}
                </div>
                <div className="grid grid-cols-7 gap-1">
                  {days.map((d, i) => !d ? <div key={i}/> : (
                    <button key={i} disabled={d.past} onClick={()=>setDate(d.date)}
                      className={`aspect-square text-sm rounded-lg flex items-center justify-center transition
                        ${d.past?"text-muted-text/30 cursor-not-allowed":""}
                        ${date?.getTime()===d.date.getTime()?"bg-violet text-white":"hover:bg-violet/20"}
                        ${d.today && date?.getTime()!==d.date.getTime()?"border border-secondary":""}`}>
                      {d.date.getDate()}
                    </button>
                  ))}
                </div>
              </div>
              {date && (
                <div className="mt-5">
                  <div className="text-sm font-semibold mb-3">Available slots on {date.toDateString()}</div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {slots.map(s => {
                      const out = soldOut.includes(s);
                      return (
                        <button key={s} disabled={out} onClick={()=>setSlot(s)}
                          className={`p-3 rounded-xl text-sm font-medium transition min-h-[44px] ${
                            out?"line-through text-muted-text/50 bg-white/5 cursor-not-allowed":
                            slot===s?"bg-violet text-white":"border border-white/15 hover:border-violet"
                          }`}>
                          {s}{out && <span className="block text-[9px]">Full</span>}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {step === 3 && (
            <form onSubmit={handleSubmit(onSubmit)} className={`space-y-4 ${Object.keys(errors).length?"shake":""}`}>
              {[
                {n:"name",l:"Full Name",t:"text",req:true},
                {n:"phone",l:"Phone",t:"tel",req:true},
                {n:"email",l:"Email",t:"email",req:true},
                {n:"pct",l:"12th Percentage",t:"number",req:true},
              ].map(f=>(
                <div key={f.n} className="float-label">
                  <input {...register(f.n as any,{required:f.req})} type={f.t} placeholder=" "/>
                  <label>{f.l}</label>
                  {(errors as any)[f.n] && <div className="text-xs text-coral mt-1">Required</div>}
                </div>
              ))}
              <div className="float-label has-value">
                <select {...register("board")} defaultValue="CBSE"><option>CBSE</option><option>ICSE</option><option>Maharashtra Board</option><option>Karnataka Board</option><option>Other</option></select>
                <label>Board</label>
              </div>
              <div className="float-label">
                <textarea {...register("notes")} placeholder=" "/>
                <label>Any specific questions?</label>
              </div>
              <button type="submit" className="w-full bg-violet text-white font-semibold py-3 rounded-full">Continue to Payment →</button>
            </form>
          )}

          {step === 4 && selected && (
            <div className="glass rounded-2xl p-6 space-y-4">
              <h3 className="font-display font-bold text-xl">Order Summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-muted-text">Type</span><span>{selected.name}</span></div>
                <div className="flex justify-between"><span className="text-muted-text">Date</span><span>{date?.toDateString()}</span></div>
                <div className="flex justify-between"><span className="text-muted-text">Time</span><span>{slot}</span></div>
                <div className="flex justify-between border-t border-white/10 pt-2 mt-2"><span className="font-bold">Total</span><span className="font-stat text-2xl text-secondary">₹{selected.price}</span></div>
              </div>
              <button onClick={pay} className="w-full bg-coral text-white font-bold py-4 rounded-full text-lg neon-glow-coral">Pay ₹{selected.price} & Confirm</button>
              <div className="text-center text-[10px] text-muted-text">Powered by <span className="text-violet font-semibold">Razorpay</span></div>
              <div className="grid grid-cols-3 gap-2 text-[10px] text-muted-text text-center pt-2 border-t border-white/5">
                <div className="flex flex-col items-center gap-1"><Lock size={14}/>Secure</div>
                <div className="flex flex-col items-center gap-1"><ShieldCheck size={14}/>Instant</div>
                <div className="flex flex-col items-center gap-1"><MessageCircle size={14}/>WhatsApp</div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {step !== 3 && (
        <div className="flex justify-between mt-8">
          <button onClick={prev} disabled={step===1} className="flex items-center gap-1 text-sm text-muted-text hover:text-light-text disabled:opacity-30 px-4 py-2"><ArrowLeft size={16}/> Back</button>
          {step < 4 && (
            <button onClick={next} disabled={(step===1&&!type)||(step===2&&(!date||!slot))} className="flex items-center gap-1 bg-violet text-white px-6 py-2.5 rounded-full font-semibold disabled:opacity-40">Next <ArrowRight size={16}/></button>
          )}
        </div>
      )}
    </div>
  );
}
