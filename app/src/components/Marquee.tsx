export function Marquee({ items }: { items: readonly string[] }) {
  const loop = [...items, ...items, ...items, ...items];
  return (
    <div className="relative flex w-full overflow-hidden border-y border-volcanic-900/15 bg-cream-100 py-6">
      <div className="flex w-max animate-marquee gap-16 whitespace-nowrap">
        {loop.map((item, i) => (
          <div
            key={i}
            className="flex shrink-0 items-center gap-16 font-display text-3xl font-bold tracking-tight text-volcanic-900 md:text-5xl"
          >
            <span>{item}</span>
            <span className="text-ochre-500">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}
