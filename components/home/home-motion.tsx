"use client";

import { usePageTurns } from "./use-page-turns";
import { useEffect } from "react";

const groups = [
  ".home-heading-label",
  ".service-options li",
  ".home-implant > div",
  ".denture-comparison > *",
  ".dentist-portrait, .dentist-copy",
  ".home-gallery-links a",
  ".home-kids > div",
  ".consultation-copy > h2, .consultation-copy blockquote, .consultation-copy figcaption, .consultation-copy > a",
  ".consultation-monitor",
  ".faq-intro",
  ".home-faq-list details",
];

export function HomeMotion() {
  usePageTurns();
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const compactViewport = matchMedia("(max-width: 767px)");
    const sections = document.querySelectorAll(".home-overview > section");
    const loops = document.querySelectorAll<HTMLElement>(
      ".home-implant, .home-kids, .home-consultation, .home-faq"
    );
    const visibility = new IntersectionObserver(entries => {
      for (const entry of entries) {
        entry.target.toggleAttribute("data-offscreen", !entry.isIntersecting);
      }
    });
    loops.forEach(section => visibility.observe(section));
    const targets = new Set<HTMLElement>();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const item = entry.target as HTMLElement;
        if (!entry.isIntersecting) continue;
        item.dataset.reveal = "shown";
        observer.unobserve(item);
      }
    }, { rootMargin: "0px 0px -3% 0px" });

    function reset() {
      observer.disconnect();
      targets.forEach(item => {
        delete item.dataset.reveal;
        item.style.removeProperty("--delay");
      });
      targets.clear();
    }

    function setup() {
      reset();
      // Mobile sheets turn as whole pages; keep their content visible during the fold.
      if (preference.matches || compactViewport.matches) return;
      sections.forEach(section => {
        groups.forEach(selector => {
          section.querySelectorAll<HTMLElement>(selector).forEach((item, index) => {
            targets.add(item);
            item.style.setProperty("--delay", Math.min(index * 45, 180) + "ms");
            item.dataset.reveal = "waiting";
            observer.observe(item);
          });
        });
      });
    }

    setup();
    preference.addEventListener("change", setup);
    compactViewport.addEventListener("change", setup);
    return () => {
      reset();
      visibility.disconnect();
      loops.forEach(section => section.removeAttribute("data-offscreen"));
      preference.removeEventListener("change", setup);
      compactViewport.removeEventListener("change", setup);
    };
  }, []);

  return null;
}
