import { useState } from "react";
import { SectionKicker } from "../components/FrameMarks";
import { ImageSlot } from "../components/ImageSlot";
import { alliedTrades } from "../content/site";

const tradeImages: Record<
  (typeof alliedTrades)[number]["id"],
  { src: string; slot: string; alt: string; tone: "dark" | "olive" | "terracotta" | "light" }
> = {
  civil: {
    src: "/images/services/construction/building-construction.jpg",
    slot: "building-construction.jpg",
    alt: "Civil construction photograph",
    tone: "dark",
  },
  interior: {
    src: "/images/services/interiors/commercial-interiors.jpg",
    slot: "commercial-interiors.jpg",
    alt: "Interior execution photograph",
    tone: "olive",
  },
  electrical: {
    src: "/images/services/electrical/electrical-works.jpg",
    slot: "electrical-works.jpg",
    alt: "Electrical works photograph",
    tone: "terracotta",
  },
  plumbing: {
    src: "/images/services/plumbing/plumbing-works.jpg",
    slot: "plumbing-works.jpg",
    alt: "Plumbing works photograph",
    tone: "dark",
  },
  fabrication: {
    src: "/images/services/fabrication/fabrication-works.jpg",
    slot: "fabrication-works.jpg",
    alt: "Fabrication photograph",
    tone: "olive",
  },
  finishing: {
    src: "/images/services/finishing/finishing-works.jpg",
    slot: "finishing-works.jpg",
    alt: "Painting and finishing photograph",
    tone: "terracotta",
  },
};

export function Difference() {
  const [active, setActive] = useState<(typeof alliedTrades)[number]["id"]>("civil");
  const img = tradeImages[active];
  const current = alliedTrades.find((t) => t.id === active)!;

  return (
    <section id="difference" className="bg-ink text-bone">
      <div className="px-5 py-20 md:px-10 md:py-28">
        <SectionKicker index="04" label="The NRV difference" />
        <h2 className="mt-6 max-w-[16ch] font-display text-5xl leading-[0.95] md:text-7xl">
          One team. Multiple expertises. One complete solution.
        </h2>
        <p className="mt-8 max-w-2xl text-lg text-bone/70">
          The inconvenience of construction is usually coordination. NRV holds civil work, interiors and allied trades on the same programme — so a school, clinic, restaurant or home is delivered as a finished environment, not a relay of subcontractors.
        </p>
      </div>

      <div className="grid border-t border-bone/15 lg:grid-cols-12">
        <div className="relative min-h-[380px] lg:col-span-5">
          <ImageSlot
            src={img.src}
            alt={img.alt}
            slot={img.slot}
            label={current.label}
            tone={img.tone}
            aspect="h-full min-h-[380px]"
            className="h-full"
          />
        </div>
        <div className="relative lg:col-span-7">
          <div className="absolute left-8 top-0 hidden h-full w-px bg-bone/20 lg:block" />
          <ol>
            {alliedTrades.map((trade, i) => (
              <li key={trade.id}>
                <button
                  type="button"
                  onMouseEnter={() => setActive(trade.id)}
                  onFocus={() => setActive(trade.id)}
                  onClick={() => setActive(trade.id)}
                  className={`relative flex w-full items-center justify-between gap-4 border-b border-bone/10 px-5 py-7 text-left md:px-12 ${
                    active === trade.id ? "bg-bone/5" : ""
                  }`}
                >
                  <span
                    className={`absolute left-[1.9rem] hidden h-3 w-3 -translate-x-1/2 rounded-full border lg:block ${
                      active === trade.id ? "border-terracotta bg-terracotta" : "border-bone/40 bg-ink"
                    }`}
                    style={{ top: "50%" }}
                  />
                  <span>
                    <span className="block font-display text-3xl md:text-4xl">{trade.label}</span>
                    <span className="mt-1 block font-mono text-[11px] uppercase tracking-[0.2em] text-bone/45">
                      {trade.note}
                    </span>
                  </span>
                  <span className="font-mono text-sm text-terracotta">0{i + 1}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
