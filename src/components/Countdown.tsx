import { useEffect, useState } from "react";

function diff(target: string) {
  const t = new Date(target).getTime() - Date.now();
  if (t <= 0) return { d: 0, h: 0, m: 0, s: 0 };
  return {
    d: Math.floor(t / 86400000),
    h: Math.floor((t % 86400000) / 3600000),
    m: Math.floor((t % 3600000) / 60000),
    s: Math.floor((t % 60000) / 1000),
  };
}

export default function Countdown({ target }: { target: string }) {
  const [t, setT] = useState(diff(target));
  useEffect(() => {
    const id = setInterval(() => setT(diff(target)), 1000);
    return () => clearInterval(id);
  }, [target]);
  const Cell = ({ n, l }: { n: number; l: string }) => (
    <div className="flex flex-col items-center">
      <span className="font-stat text-2xl text-secondary leading-none">{String(n).padStart(2, "0")}</span>
      <span className="text-[9px] text-muted-text uppercase tracking-wider mt-1">{l}</span>
    </div>
  );
  return (
    <div className="flex items-center gap-3">
      <Cell n={t.d} l="Days"/>
      <span className="text-secondary/40">:</span>
      <Cell n={t.h} l="Hrs"/>
      <span className="text-secondary/40">:</span>
      <Cell n={t.m} l="Min"/>
      <span className="text-secondary/40">:</span>
      <Cell n={t.s} l="Sec"/>
    </div>
  );
}
