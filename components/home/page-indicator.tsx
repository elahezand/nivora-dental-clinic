"use client";

import { useEffect, useState } from "react";

export function PageIndicator() {
  const [pages, setPages] = useState<HTMLElement[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const list = Array.from(
      document.querySelectorAll<HTMLElement>(".hero, .home-overview > section, .footer-page")
    );
    setPages(list);
    if (!list.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let best = -1;
        let bestRatio = 0;
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio > bestRatio) {
            bestRatio = entry.intersectionRatio;
            best = list.indexOf(entry.target as HTMLElement);
          }
        }
        if (best >= 0) setActive(best);
      },
      { threshold: [0.35, 0.55, 0.75] }
    );

    list.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  if (pages.length < 2) return null;

  const labels = pages.map((page, index) => {
    const heading = page.querySelector("h1, h2");
    return heading?.textContent?.trim() || `Section ${index + 1}`;
  });

  const jumpTo = (index: number) => {
    const target = pages[index];
    const header = document.querySelector<HTMLElement>(".site-header");
    if (!target) return;
    const offset = header ? header.getBoundingClientRect().bottom : 0;
    const top = index === 0 ? 0 : window.scrollY + target.getBoundingClientRect().top - offset;
    window.scrollTo({
      top: Math.max(0, top),
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  };

  return (
    <nav
      aria-label="Page sections"
      className="pointer-events-auto fixed top-1/2 left-4 z-25 hidden -translate-y-1/2 flex-col items-center gap-2 rounded-full border border-(--rule)/80 bg-(--surface)/75 px-2 py-3 shadow-(--shadow-soft) backdrop-blur-md min-[1180px]:flex"
    >
      <span className="mb-1 text-[10px] font-semibold tabular-nums tracking-[.06em] text-(--blue)">
        {String(active + 1).padStart(2, "0")}
      </span>
      {pages.map((page, index) => (
        <button
          key={index}
          type="button"
          aria-label={`Go to ${labels[index]}`}
          aria-current={active === index ? "step" : undefined}
          onClick={() => jumpTo(index)}
          className="grid size-6 place-items-center rounded-full"
        >
          <span className={`rounded-full motion-safe:transition-all motion-safe:duration-250 ${
            active === index
              ? "h-5 w-2 bg-(--blue)"
              : "size-1.5 bg-(--flower-blue)/65 hover:bg-(--blue)"
          }`} />
        </button>
      ))}
      <span className="mt-1 text-[10px] font-medium tabular-nums tracking-[.06em] text-(--muted)">
        {String(pages.length).padStart(2, "0")}
      </span>
    </nav>
  );
}
