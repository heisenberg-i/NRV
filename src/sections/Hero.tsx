import { motion, useReducedMotion } from "framer-motion";
import { FrameMarks } from "../components/FrameMarks";
import { ImageSlot } from "../components/ImageSlot";
import { images, site } from "../content/site";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section id="top" className="relative min-h-[100svh] bg-ink text-bone">
      <div className="absolute inset-0 drawing-grid-dark opacity-70" />
      <div className="relative grid min-h-[100svh] grid-cols-1 md:grid-cols-12">
        <div className="flex flex-col justify-between px-5 pb-8 pt-24 md:col-span-5 md:px-8 md:py-28 lg:px-10">
          <div>
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-mono text-[11px] uppercase tracking-[0.34em] text-terracotta"
            >
              {site.brand.name} · {site.brand.city}
            </motion.p>
            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-[11ch] font-display text-[12vw] leading-[0.9] tracking-tight sm:text-6xl md:text-5xl lg:text-6xl xl:text-[5.4vw]"
            >
              From foundation to the last detail.
            </motion.h1>
            <motion.p
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.24 }}
              className="mt-8 max-w-md text-base leading-relaxed text-bone/70 md:text-lg"
            >
              {site.brand.support}
            </motion.p>
          </div>

          <div className="mt-12 flex flex-wrap items-end justify-between gap-6">
            <a
              href="#contact"
              className="group inline-flex items-center gap-4 border border-bone/30 px-6 py-4 font-mono text-[11px] uppercase tracking-[0.28em] transition hover:border-terracotta hover:bg-terracotta hover:text-bone"
            >
              Start an enquiry
              <span aria-hidden="true" className="transition group-hover:translate-x-1">
                →
              </span>
            </a>
            <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-bone/50">
              <div>{site.brand.tagline}</div>
              <div className="mt-1">Sheet 00 / Hero</div>
            </div>
          </div>
        </div>

        <div className="relative md:col-span-7">
          <div className="relative h-[52vh] min-h-[320px] md:h-full md:min-h-full">
            <ImageSlot
              src={images.hero.src}
              alt={images.hero.alt}
              slot={images.hero.slot}
              label="Residence"
              tone="terracotta"
              aspect="h-full"
              className="h-full min-h-[420px] lg:min-h-full"
            />
            <FrameMarks inverted />
            <div className="pointer-events-none absolute left-4 top-4 font-mono text-[10px] uppercase tracking-[0.22em] text-bone/80">
              N 12.97 · E 77.59
            </div>
            <div className="pointer-events-none absolute bottom-4 right-4 font-mono text-[10px] uppercase tracking-[0.22em] text-bone/80">
              Scale — 1 : space
            </div>
          </div>
        </div>
      </div>

      <a
        href="#intro"
        className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.3em] text-bone/60 lg:block"
      >
        <span className="flex flex-col items-center gap-2">
          Scroll
          <span className="h-10 w-px bg-bone/40" />
        </span>
      </a>
    </section>
  );
}
