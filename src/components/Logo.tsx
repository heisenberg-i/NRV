type LogoProps = {
  inverted?: boolean;
  withWordmark?: boolean;
  className?: string;
};

export function Logo({ inverted = false, withWordmark = true, className = "" }: LogoProps) {
  const ink = inverted ? "#F1EBE0" : "#141210";
  const accent = "#C45C26";

  return (
    <a href="#top" className={`inline-flex items-center gap-3 ${className}`} aria-label="NRV Enterprises">
      <svg viewBox="0 0 48 48" className="h-9 w-9 shrink-0" aria-hidden="true">
        <rect x="1.5" y="1.5" width="45" height="45" fill="none" stroke={ink} strokeWidth="1.5" />
        <rect x="6" y="6" width="7" height="7" fill={accent} />
        <path d="M15 36V12h4.6v15.2L32.2 12H37v24h-4.6V20.8L19.6 36H15Z" fill={ink} />
      </svg>
      {withWordmark ? (
        <span className="leading-none">
          <span className="block font-sans text-[11px] font-bold tracking-[0.28em]" style={{ color: ink }}>
            NRV
          </span>
          <span
            className="mt-0.5 block font-mono text-[9px] tracking-[0.22em] uppercase"
            style={{ color: inverted ? "#cfc6b6" : "#6f6a62" }}
          >
            Enterprises
          </span>
        </span>
      ) : null}
    </a>
  );
}
