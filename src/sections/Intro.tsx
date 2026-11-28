import { motion, useReducedMotion } from "framer-motion";
import { ImageSlot } from "../components/ImageSlot";
import { SectionKicker } from "../components/FrameMarks";
import { images } from "../content/site";

export function Intro() {
  const reduce = useReducedMotion();

  return (
    <section id="intro" className="relative bg-bone px-5 py-24 md:px-10 md:py-32">
      <div className="mb-16 flex items-end justify-between gap-6">
        <SectionKicker index="01" label="Practice" />
        <span className="hidden font-mono text-[10px] uppercase tracking-[0.24em] text-mute md:block">
          Bengaluru · Construction · Interiors
        </span>
      </div>

      <div className="grid items-end gap-10 lg:grid-cols-12">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          className="font-display text-4xl leading-[1.05] md:text-6xl lg:col-span-8 lg:text-7xl"
        >
          Construction is not a pile of trades. It is the work of bringing a complete space into the world.
        </motion.p>
        <p className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.18em] text-mute lg:col-span-4">
          One coordinating team — so civil, interiors, electrical, plumbing, fabrication and finishing are not seven separate conversations.
        </p>
      </div>

      <div className="mt-20 grid gap-6 lg:grid-cols-12">
        <div className="relative lg:col-span-5 lg:col-start-2 lg:mt-16">
          <ImageSlot
            src={images.intro.src}
            alt={images.intro.alt}
            slot={images.intro.slot}
            label="Site to interior"
            tone="olive"
            aspect="aspect-[3/4]"
          />
          <div className="absolute -right-6 bottom-[-12%] hidden w-[42%] md:block">
            <ImageSlot
              src={images.hospital.src}
              alt={images.hospital.alt}
              slot={images.hospital.slot}
              label="Care"
              tone="dark"
              aspect="aspect-square"
            />
          </div>
        </div>
        <div className="flex flex-col justify-between lg:col-span-5 lg:col-start-8">
          <div className="mb-8 w-2/3">
            <ImageSlot
              src={images.restaurant.src}
              alt={images.restaurant.alt}
              slot={images.restaurant.slot}
              label="Commercial interior"
              tone="terracotta"
              aspect="aspect-[5/3]"
            />
          </div>
          <p className="max-w-md text-lg leading-relaxed text-ink/80">
            NRV Enterprises undertakes construction and interior-related projects for schools, hospitals, restaurants, commercial floors and homes. The work is integrated on purpose: one team holds the sequence from structure to the last coat of paint.
          </p>
          <div className="mt-12 border-t border-line pt-8">
            <p className="font-display text-3xl italic leading-snug md:text-4xl">
              “Clients should not have to assemble a building from a list of contractors.”
            </p>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.22em] text-mute">
              Positioning · Integrated execution
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
