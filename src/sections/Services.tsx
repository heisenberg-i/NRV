import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ImageSlot } from "../components/ImageSlot";
import { SectionKicker } from "../components/FrameMarks";
import { services, type ServiceId } from "../content/site";

export function Services() {
  const [active, setActive] = useState<ServiceId>(services[0].id);
  const current = services.find((s) => s.id === active) ?? services[0];
  const reduce = useReducedMotion();

  return (
    <section id="services" className="relative border-t border-line bg-paper">
      <div className="px-5 py-16 md:px-10">
        <SectionKicker index="02" label="Scope of work" />
        <h2 className="mt-6 max-w-[14ch] font-display text-5xl leading-[0.95] md:text-7xl">
          What a complete space actually requires.
        </h2>
      </div>

      <div className="grid lg:grid-cols-12">
        <div className="lg:col-span-6">
          {services.map((service) => {
            const open = service.id === active;
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => setActive(service.id)}
                onMouseEnter={() => setActive(service.id)}
                className={`group flex w-full items-stretch border-t border-ink/10 text-left transition ${
                  open ? "bg-ink text-bone" : "bg-transparent text-ink hover:bg-ink/5"
                }`}
                aria-pressed={open}
              >
                <span className="flex w-16 items-start justify-center py-7 font-mono text-xs text-terracotta">
                  {service.index}
                </span>
                <span className="flex-1 py-6 pr-6">
                  <span className="block font-display text-3xl leading-none md:text-5xl">{service.title}</span>
                  <span className={`mt-2 block font-mono text-[11px] uppercase tracking-[0.2em] ${open ? "text-bone/60" : "text-mute"}`}>
                    {service.short}
                  </span>
                  <AnimatePresence initial={false}>
                    {open ? (
                      <motion.span
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="mt-4 block overflow-hidden text-sm leading-relaxed md:text-base"
                      >
                        {service.description}
                        <span className="mt-4 flex flex-wrap gap-2">
                          {service.items.map((item) => (
                            <span
                              key={item}
                              className="border border-current/25 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.16em]"
                            >
                              {item}
                            </span>
                          ))}
                        </span>
                      </motion.span>
                    ) : null}
                  </AnimatePresence>
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative min-h-[420px] lg:col-span-6 lg:min-h-[720px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="absolute inset-0"
            >
              <ImageSlot
                src={current.image.src}
                alt={current.image.alt}
                slot={current.image.slot}
                label={current.title}
                tone={current.id === "construction" ? "dark" : current.id === "institutional" ? "olive" : "terracotta"}
                aspect="h-full min-h-[420px] lg:min-h-[720px]"
                className="h-full"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
