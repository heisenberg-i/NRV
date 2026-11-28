import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ImageSlot } from "../components/ImageSlot";
import { SectionKicker } from "../components/FrameMarks";
import {
  projectCategories,
  projects,
  type Project,
  type ProjectCategoryId,
} from "../content/site";

export function Projects() {
  const [filter, setFilter] = useState<ProjectCategoryId>("all");
  const [open, setOpen] = useState<Project | null>(null);
  const reduce = useReducedMotion();

  const visible = useMemo(
    () => (filter === "all" ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <section id="projects" className="bg-bone px-5 py-24 md:px-10 md:py-32">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <SectionKicker index="03" label="Folio" />
          <h2 className="mt-6 font-display text-5xl leading-[0.95] md:text-7xl">
            Selected work across buildings and interiors.
          </h2>
          <p className="mt-5 max-w-xl text-ink/75">
            A growing folio of residential, commercial and institutional spaces. Add new work in{" "}
            <code className="font-mono text-sm">src/content/site.ts</code> and{" "}
            <code className="font-mono text-sm">public/images/projects/</code>.
          </p>
        </div>
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-mute">
          {visible.length} projects
        </p>
      </div>

      <div className="mt-12 flex gap-2 overflow-x-auto pb-2">
        {projectCategories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setFilter(cat.id)}
            className={`shrink-0 border px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] transition ${
              filter === cat.id
                ? "border-ink bg-ink text-bone"
                : "border-line text-mute hover:border-ink"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-6">
        {visible.map((project, i) => (
          <button
            key={project.id}
            type="button"
            onClick={() => setOpen(project)}
            className={`group text-left ${i % 5 === 0 ? "md:col-span-4" : "md:col-span-2"} ${
              i % 3 === 1 ? "md:mt-12" : ""
            }`}
          >
            <div className="overflow-hidden">
              <ImageSlot
                src={project.cover.src}
                alt={project.cover.alt}
                slot={project.cover.slot}
                label={project.name.replace(" — replace", "")}
                tone={i % 3 === 0 ? "dark" : i % 3 === 1 ? "olive" : "terracotta"}
                aspect={i % 5 === 0 ? "aspect-[16/10]" : "aspect-[4/5]"}
                className="transition duration-500 group-hover:scale-[1.02]"
              />
            </div>
            <div className="mt-3 flex items-start justify-between gap-4">
              <div>
                <p className="font-display text-2xl leading-tight">{project.name}</p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-mute">
                  {labelFor(project.category)} · {project.location}
                </p>
              </div>
              <span className="font-mono text-[10px] text-terracotta">Open</span>
            </div>
          </button>
        ))}
      </div>

      {createPortal(
      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-[80] overflow-y-auto bg-ink text-bone"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-title"
          >
            <div className="mx-auto max-w-6xl px-5 py-10 md:px-10">
              <div className="flex items-start justify-between gap-6">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-terracotta">
                    {open.placeholder ? "Sample placeholder" : "Project"}
                  </p>
                  <h3 id="project-title" className="mt-3 font-display text-4xl md:text-6xl">
                    {open.name}
                  </h3>
                  <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-bone/60">
                    {labelFor(open.category)} · {open.location}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(null)}
                  className="font-mono text-[11px] uppercase tracking-[0.24em]"
                >
                  Close
                </button>
              </div>
              <p className="mt-8 max-w-2xl text-bone/75">{open.description}</p>
              <div className="mt-10 grid gap-4 md:grid-cols-2">
                <ImageSlot
                  src={open.cover.src}
                  alt={open.cover.alt}
                  slot={open.cover.slot}
                  label="Cover"
                  tone="terracotta"
                  aspect="aspect-[4/3]"
                />
                {open.gallery.map((img) => (
                  <ImageSlot
                    key={img.slot}
                    src={img.src}
                    alt={img.alt}
                    slot={img.slot}
                    label="Gallery"
                    tone="olive"
                    aspect="aspect-[4/3]"
                  />
                ))}
              </div>
              {open.beforeAfter ? (
                <div className="mt-10">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-terracotta">
                    Before / after
                  </p>
                  <div className="mt-4 grid gap-4 md:grid-cols-2">
                    <ImageSlot
                      src={open.beforeAfter.before.src}
                      alt={open.beforeAfter.before.alt}
                      slot={open.beforeAfter.before.slot}
                      label="Before"
                      tone="dark"
                      aspect="aspect-[16/10]"
                    />
                    <ImageSlot
                      src={open.beforeAfter.after.src}
                      alt={open.beforeAfter.after.alt}
                      slot={open.beforeAfter.after.slot}
                      label="After"
                      tone="olive"
                      aspect="aspect-[16/10]"
                    />
                  </div>
                </div>
              ) : null}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>,
      document.body,
      )}
    </section>
  );
}

function labelFor(id: string) {
  return projectCategories.find((c) => c.id === id)?.label ?? id;
}
