"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function FaqList({ children }: { children: ReactNode }) {
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = list.current;
    if (!root) return;

    function keepOneOpen(event: Event) {
      const opened = event.target;
      if (!(opened instanceof HTMLDetailsElement) || !opened.open) return;
      root?.querySelectorAll("details").forEach(item => {
        if (item !== opened) item.open = false;
      });
    }

    root.addEventListener("toggle", keepOneOpen, true);
    return () => root.removeEventListener("toggle", keepOneOpen, true);
  }, []);

  return <div ref={list} className="home-faq-list grid gap-2.5">
    {children}
  </div>;
}
