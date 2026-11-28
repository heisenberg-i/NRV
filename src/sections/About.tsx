import { ImageSlot } from "../components/ImageSlot";
import { SectionKicker } from "../components/FrameMarks";
import { images, site } from "../content/site";

export function About() {
  return (
    <section id="about" className="bg-bone px-5 py-24 md:px-10 md:py-32">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionKicker index="06" label="Studio" />
          <h2 className="mt-6 font-display text-5xl leading-[0.95] md:text-7xl">
            NRV Enterprises, Bengaluru.
          </h2>
          <p className="mt-8 text-lg leading-relaxed text-ink/80">
            NRV Enterprises is a proprietorship based in Bengaluru, Karnataka, led by {site.contact.personName}. The practice undertakes integrated construction and interior solutions for educational, healthcare, hospitality, commercial and residential spaces.
          </p>
          <p className="mt-5 leading-relaxed text-ink/75">
            {site.contact.personName} has worked in the industry since 2015. NRV Enterprises itself is a recent establishment — this site is the public face of that practice, not a reconstructed company history.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          <ImageSlot
            src={images.leadership.src}
            alt={images.leadership.alt}
            slot={images.leadership.slot}
            label={site.contact.personName}
            tone="dark"
            aspect="aspect-[3/4]"
            className="sm:mt-12"
          />
          <div className="flex flex-col gap-4">
            <ImageSlot
              src={images.team.src}
              alt={images.team.alt}
              slot={images.team.slot}
              label="Team"
              tone="olive"
              aspect="aspect-[4/3]"
            />
            <ImageSlot
              src={images.aboutCompany.src}
              alt={images.aboutCompany.alt}
              slot={images.aboutCompany.slot}
              label="Company"
              tone="terracotta"
              aspect="aspect-[4/3]"
            />
          </div>
        </div>
      </div>

      <div className="mt-20 grid gap-px bg-line sm:grid-cols-3">
        <div className="bg-bone p-8">
          <p className="font-display text-6xl">2015</p>
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-mute">
            Industry practice of the principal — not the company founding date
          </p>
        </div>
        <div className="bg-bone p-8">
          <p className="font-display text-4xl leading-tight">Bengaluru</p>
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-mute">
            Karnataka, India
          </p>
        </div>
        <div className="bg-bone p-8">
          <p className="font-display text-4xl leading-tight">Integrated</p>
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-mute">
            Construction and interiors, one coordinating team
          </p>
        </div>
      </div>
    </section>
  );
}
