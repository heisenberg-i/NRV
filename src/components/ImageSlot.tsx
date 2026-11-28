import { useEffect, useRef, useState } from "react";

type ImageSlotProps = {
  src: string;
  alt: string;
  slot: string;
  className?: string;
  aspect?: string;
  label?: string;
  tone?: "light" | "dark" | "terracotta" | "olive";
};

const tones: Record<NonNullable<ImageSlotProps["tone"]>, string> = {
  light: "bg-paper text-ink",
  dark: "bg-char text-bone",
  terracotta: "bg-terracotta text-bone",
  olive: "bg-olive text-bone",
};

export function ImageSlot({
  src,
  alt,
  slot,
  className = "",
  aspect = "aspect-[4/5]",
  label,
  tone = "light",
}: ImageSlotProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const showPhoto = !failed && loaded;

  useEffect(() => {
    setFailed(false);
    setLoaded(false);
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [src]);

  return (
    <figure className={`relative w-full overflow-hidden ${aspect} ${className}`}>
      {!failed ? (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading="eager"
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => {
            setFailed(true);
            setLoaded(false);
          }}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            showPhoto ? "opacity-100" : "opacity-0"
          }`}
        />
      ) : null}

      {!showPhoto ? (
        <div className={`absolute inset-0 ${tones[tone]}`} aria-hidden={!failed}>
          <ArchitecturalField tone={tone} slot={slot} label={label} />
        </div>
      ) : null}

      <figcaption className="sr-only">{alt}</figcaption>
    </figure>
  );
}

function ArchitecturalField({
  tone,
  slot,
  label,
}: {
  tone: NonNullable<ImageSlotProps["tone"]>;
  slot: string;
  label?: string;
}) {
  const line = tone === "light" ? "stroke-ink/20" : "stroke-bone/20";
  const fill = tone === "light" ? "fill-ink" : "fill-bone";

  return (
    <div className="absolute inset-0">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice">
        <g className={line} fill="none" strokeWidth="1">
          <rect x="24" y="24" width="352" height="452" />
          <line x1="24" y1="160" x2="376" y2="160" />
          <line x1="24" y1="340" x2="376" y2="340" />
          <line x1="140" y1="24" x2="140" y2="476" />
          <line x1="260" y1="24" x2="260" y2="476" />
          <polyline points="80,476 80,220 200,90 320,220 320,476" />
          <rect x="170" y="250" width="60" height="110" />
          <circle cx="200" cy="90" r="18" />
        </g>
        <g className={fill} opacity="0.12">
          <rect x="24" y="340" width="116" height="136" />
        </g>
      </svg>
      <div className="absolute left-3 top-3 font-mono text-[10px] uppercase tracking-[0.22em] opacity-70">
        Slot
      </div>
      <div className="absolute right-3 top-3 font-mono text-[10px] tracking-[0.16em] opacity-70">
        {slot}
      </div>
      <div className="absolute inset-x-6 bottom-6">
        <p className="font-display text-2xl leading-none md:text-3xl">{label ?? "Photograph to follow"}</p>
        <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] opacity-70">
          Replace file · layout holds
        </p>
      </div>
    </div>
  );
}
