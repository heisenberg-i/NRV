import { alliedTrades } from "../content/site";

export function TradeMarquee() {
  const loop = [...alliedTrades, ...alliedTrades, ...alliedTrades];
  return (
    <div className="overflow-hidden border-y border-line bg-ink text-bone" aria-hidden="true">
      <div className="flex w-max animate-[marquee_36s_linear_infinite] motion-reduce:animate-none">
        {loop.map((t, i) => (
          <span key={`${t.id}-${i}`} className="flex items-center gap-6 px-6 py-4">
            <span className="font-display text-3xl italic">{t.label}</span>
            <span className="h-2 w-2 bg-terracotta" />
          </span>
        ))}
      </div>
    </div>
  );
}
