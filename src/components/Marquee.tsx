export default function Marquee({ items }: { items: string[] }) {
  const list = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-white/5 py-3 bg-black/20" aria-hidden>
      <div className="flex gap-12 marquee-track whitespace-nowrap text-muted-text font-display text-sm tracking-wider uppercase">
        {list.map((item, i) => (
          <span key={i} className="flex items-center gap-12">
            <span>{item}</span>
            <span className="text-violet">•</span>
          </span>
        ))}
      </div>
    </div>
  );
}
