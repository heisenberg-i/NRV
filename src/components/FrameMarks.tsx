export function FrameMarks({ inverted = false }: { inverted?: boolean }) {
  const c = inverted ? "bg-bone/40" : "bg-ink/40";
  return (
    <>
      <span className={`pointer-events-none absolute left-3 top-3 h-3 w-3 border-l border-t ${inverted ? "border-bone/50" : "border-ink/40"}`} />
      <span className={`pointer-events-none absolute right-3 top-3 h-3 w-3 border-r border-t ${inverted ? "border-bone/50" : "border-ink/40"}`} />
      <span className={`pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l ${inverted ? "border-bone/50" : "border-ink/40"}`} />
      <span className={`pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r ${inverted ? "border-bone/50" : "border-ink/40"}`} />
      <span className={`pointer-events-none absolute left-1/2 top-0 h-2 w-px -translate-x-1/2 ${c}`} />
      <span className={`pointer-events-none absolute bottom-0 left-1/2 h-2 w-px -translate-x-1/2 ${c}`} />
    </>
  );
}

export function SectionKicker({ index, label }: { index: string; label: string }) {
  return (
    <div className="flex items-baseline gap-4">
      <span className="font-mono text-[11px] tracking-[0.28em] text-terracotta">{index}</span>
      <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-mute">{label}</span>
    </div>
  );
}
