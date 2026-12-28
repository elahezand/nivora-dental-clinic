"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Tooth } from "../ui/brand";

export function VisitJourney({ children }: { children: ReactNode }) {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = container.current;
    if (!root) return;
    const tooth = root.querySelector<HTMLElement>(".visit-tooth")!;
    const stops = [...root.querySelectorAll<HTMLElement>(".visit-icon")];
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const options = { duration: 15500, iterations: Infinity, easing: "linear" };
    let animations: Animation[] = [];
    let visible = false;

    function clear() {
      animations.forEach(animation => animation.cancel());
      animations = [];
    }

    function start() {
      clear();
      if (!visible || motion.matches || !root) return;
      const box = root.getBoundingClientRect();
      const points = stops.map(stop => {
        const rect = stop.getBoundingClientRect();
        return { x: rect.left - box.left + rect.width / 2, y: rect.top - box.top + rect.height / 2 };
      });
      const vertical = points[1].y > points[0].y;
      const frames: Keyframe[] = [];
      const arrivals = [0.07, 0.32, 0.57];
      points.forEach(({ x, y }, i) => {
        const at = arrivals[i];
        const position = (dx = 0, dy = 0) => `translate(${x + dx}px, ${y + dy}px)`;
        if (!i) frames.push({ offset: 0, opacity: 0, transform: position(vertical ? 0 : -x, vertical ? -30 : 0) });
        frames.push(
          { offset: at, opacity: 1, transform: position() + " scale(1.12)" },
          { offset: at + .02, opacity: 1, transform: position() },
          { offset: at + .14, opacity: 1, transform: position() }
        );
        if (i < points.length - 1) {
          const next = points[i + 1];
          frames.push({ offset: at + .195, opacity: 1, transform: position((next.x - x) / 2, (next.y - y) / 2) + " rotate(14deg)" });
        } else {
          frames.push({ offset: .75, opacity: 0, transform: position() + " scale(.7)" },
            { offset: 1, opacity: 0, transform: position() });
        }
        // Keep every step readable while the tooth highlights the current one.
        const copy = stops[i].nextElementSibling!;
        animations.push(copy.animate([
          { offset: 0, transform: "none" },
          { offset: at, transform: "none" },
          { offset: at + .025, transform: "translateY(-4px)" },
          { offset: at + .055, transform: "none" },
          { offset: 1, transform: "none" },
        ], options));
      });
      animations.push(tooth.animate(frames, options));
    }

    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    const resize = new ResizeObserver(start);
    view.observe(root);
    resize.observe(root);
    motion.addEventListener("change", start);
    return () => {
      clear();
      resize.disconnect();
      view.disconnect();
      motion.removeEventListener("change", start);
    };
  }, []);

  return <div className="relative" ref={container}>
    {children}
    <span className="visit-tooth absolute grid place-items-center rounded-full inset-[0_auto_auto_0] [translate:-50%_-50%] w-12
      h-12 opacity-0 pointer-events-none text-[#116863] bg-[#c8ece3] shadow-[0_3px_10px_#102d5330]
      [&_svg]:[fill:white] motion-reduce:hidden" aria-hidden="true"><Tooth size={32} /></span>
  </div>;
}
