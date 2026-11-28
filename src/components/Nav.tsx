import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Logo } from "./Logo";
import { site } from "../content/site";
import { useActiveSection } from "../hooks/useActiveSection";

export function Nav() {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const ids = site.nav.map((n) => n.id);
  const active = useActiveSection(ids);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[56] bg-ink/92 text-bone">
        <div className="flex items-center justify-between px-4 py-4 md:px-8">
          <Logo inverted withWordmark />
          <div className="flex items-center gap-6">
            <nav className="hidden items-center gap-5 lg:flex" aria-label="Primary">
              {site.nav.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`font-mono text-[10px] uppercase tracking-[0.22em] transition ${
                    active === item.id ? "text-terracotta" : "text-bone/80 hover:text-bone"
                  }`}
                >
                  {item.index} {item.label}
                </a>
              ))}
            </nav>
            <button
              type="button"
              className="font-mono text-[10px] uppercase tracking-[0.28em] text-bone"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? "Close" : "Index"}
            </button>
          </div>
        </div>
      </header>

      {createPortal(
      <AnimatePresence>
        {open ? (
          <motion.div
            id="site-menu"
            role="dialog"
            aria-label="Site index"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-ink text-bone"
          >
            <div className="drawing-grid-dark flex h-full flex-col px-6 py-6 md:px-12">
              <div className="flex items-center justify-between">
                <Logo inverted />
                <button
                  type="button"
                  className="font-mono text-[11px] uppercase tracking-[0.28em]"
                  onClick={() => setOpen(false)}
                >
                  Close
                </button>
              </div>
              <nav className="my-auto grid gap-2 md:grid-cols-2">
                {site.nav.map((item, i) => (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    initial={reduce ? false : { y: 24, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.04 * i, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="group flex items-end justify-between border-b border-bone/15 py-5"
                  >
                    <span className="font-display text-5xl leading-none md:text-7xl">{item.label}</span>
                    <span className="font-mono text-sm text-terracotta">{item.index}</span>
                  </motion.a>
                ))}
              </nav>
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-bone/50">
                {site.brand.city} · {site.brand.tagline}
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>,
      document.body,
      )}
    </>
  );
}
