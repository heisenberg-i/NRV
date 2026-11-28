import { SectionKicker } from "../components/FrameMarks";
import { processSteps } from "../content/site";

export function Process() {
  return (
    <section id="process" className="relative overflow-hidden bg-paper px-5 py-24 md:px-10 md:py-32">
      <div className="measure-h absolute inset-x-0 top-12 h-px opacity-40" />
      <SectionKicker index="05" label="Method" />
      <h2 className="mt-6 max-w-[12ch] font-display text-5xl leading-[0.95] md:text-7xl">
        A sequence, not a scramble.
      </h2>
      <p className="mt-6 max-w-xl text-ink/75">
        Five movements from first conversation to handover. Simple enough to follow. Strict enough that trades meet the same drawing.
      </p>

      <ol className="mt-16 divide-y divide-line border-y border-line">
        {processSteps.map((step) => (
          <li
            key={step.index}
            className="grid gap-4 py-10 md:grid-cols-12 md:items-baseline"
          >
            <span className="font-display text-5xl text-terracotta md:col-span-2">{step.index}</span>
            <h3 className="font-sans text-2xl font-medium md:col-span-4">{step.title}</h3>
            <p className="text-ink/75 md:col-span-6">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
