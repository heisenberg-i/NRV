import { useEffect, useState } from "react";

export function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [on, setOn] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    setOn(true);
    document.documentElement.classList.add("has-custom-cursor");

    const move = (e: PointerEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, []);

  if (!on) return null;

  return (
    <div
      className="pointer-events-none fixed z-[80] mix-blend-difference"
      style={{ left: pos.x, top: pos.y, transform: "translate(-50%, -50%)" }}
      aria-hidden="true"
    >
      <div className="relative h-8 w-8">
        <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-bone" />
        <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-bone" />
        <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 bg-terracotta" />
      </div>
    </div>
  );
}
