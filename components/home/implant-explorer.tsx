"use client";

import { getImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

const parts = [
  { title: "Crown", text: "The visible part of the tooth. Its shape and shade are designed to match the teeth beside it." },
  { title: "Abutment", text: "The connector beneath the crown. It joins the crown to the implant body." },
  { title: "Implant body", text: "The threaded base sits in the jawbone and supports the connector and crown above it." },
];

// SVG image elements lack native lazy loading and srcset.
const { props: artwork } = getImageProps({
  src: "/images/clinic/implant-parts.webp", width: 440, height: 660, alt: "",
});

function ImplantModel({ step }: { step: number }) {
  const model = useRef<SVGSVGElement>(null);
  const [nearby, setNearby] = useState(false);
  useEffect(() => {
    if (!model.current) return;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        setNearby(true);
        observer.disconnect();
      }
    }, { rootMargin: "100% 0px" });
    observer.observe(model.current);
    return () => observer.disconnect();
  }, []);
  const lift = "motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out";
  const marker = [495, 710, 1190][step];
  return <div className="relative rounded-[32px] [background:radial-gradient(circle_at_50%_48%,light-dark(#e9f3fd,#152a45)_0%,transparent_72%)] p-2">
    <svg ref={model} viewBox="0 0 1024 1536" aria-hidden="true"
      className="mx-auto h-[min(39dvh,340px)] w-full md:h-[min(64dvh,560px)]">
      <defs>
        <image id="implant-art" href={nearby ? artwork.src : undefined} width="1024" height="1536" />
        <clipPath id="crown-cut"><rect width="1024" height="610" /></clipPath>
        <clipPath id="connector-cut"><rect y="610" width="1024" height="320" /></clipPath>
        <clipPath id="body-cut"><rect y="930" width="1024" height="606" /></clipPath>
      </defs>
      <path d="M508 435V1080" stroke="var(--blue)" strokeWidth="3" opacity=".32" strokeDasharray="9 12" />
      <use href="#implant-art" clipPath="url(#connector-cut)" />
      <g className={lift} style={{ transform: step === 2 ? "translateY(0)" : "translateY(-68px)" }}>
        <use href="#implant-art" clipPath="url(#body-cut)" />
      </g>
      <g className={lift} style={{ transform: step === 0 ? "translateY(235px)" : "translateY(0)" }}>
        <use href="#implant-art" clipPath="url(#crown-cut)" />
      </g>
      <g className={lift} style={{ transform: "translateY(" + marker + "px)" }}>
        <path d="M590 0H830L900-70H996" stroke="var(--blue)" strokeWidth="4" fill="none" />
        <circle cx="590" r="17" fill="var(--blue)" stroke="white" strokeWidth="7" />
        <text x="948" y="-90" fontSize="66" textAnchor="middle" fontWeight="600" fill="var(--blue)">0{step+1}</text>
      </g>
    </svg>
  </div>;
}

export function ImplantExplorer() {
  const [step, setStep] = useState(0);
  return <div className="mx-auto grid w-[min(92%,1100px)] items-center gap-8 md:grid-cols-[1fr_1.08fr] md:gap-x-[6%]">
    <ImplantModel step={step} />
    <div>
      <h2 id="implant-title" className="text-balance">How a dental implant fits together</h2>
      <div className="mt-6 flex gap-1.5 rounded-full border border-(--rule) bg-(--surface-soft) p-1.5 shadow-(--shadow-soft) md:mt-8" role="group" aria-label="Implant parts">
        {parts.map(({ title }, i) => <button key={title} aria-pressed={i === step} onClick={() => setStep(i)}
          className="flex-1 rounded-full py-2.5 px-3 text-sm font-semibold text-(--muted) motion-safe:transition-all motion-safe:duration-200
          hover:text-(--ink) aria-pressed:bg-(--home-navy) aria-pressed:text-white aria-pressed:shadow-[0_6px_16px_-6px_#0e294b80]">
          {title}
        </button>)}
      </div>
      <div aria-live="polite" aria-atomic="true" className="mt-5 min-h-34 rounded-[22px] border border-(--rule) bg-(--surface) p-6 shadow-(--shadow-soft) md:min-h-40 md:p-7">
        <div key={step} className="motion-safe:animate-settle">
          <h3 className="flex items-center gap-3">
            <span className="inline-grid size-8 place-items-center rounded-full bg-(--surface-tint) text-sm font-bold text-(--blue)">0{step+1}</span>
            {parts[step].title}
          </h3>
          <p className="mt-2.5 max-w-[44ch] text-pretty md:text-[17px]">{parts[step].text}</p>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2.5 [&_button]:grid [&_button]:size-11 [&_button]:place-items-center [&_button]:rounded-full [&_button]:border [&_button]:border-(--rule) [&_button]:bg-(--surface) [&_button]:shadow-(--shadow-soft) [&_button:disabled]:opacity-35 motion-safe:[&_button]:transition-colors [&_button:enabled:hover]:bg-(--control-surface) [&_button:enabled:hover]:border-(--blue)">
          <button data-part-step="-1" disabled={step === 0} onClick={() => setStep(step-1)} aria-label="Previous part"><ChevronLeft size={19}/></button>
          <button data-part-step="1" disabled={step === parts.length-1} onClick={() => setStep(step+1)} aria-label="Next part"><ChevronRight size={19}/></button>
        </div>
        <Link href="/services#implants" className="inline-flex items-center gap-2 rounded-full bg-(--surface-tint) px-5 py-2.5 text-sm font-semibold text-(--blue) motion-safe:transition-all hover:bg-(--home-navy) hover:text-white">Explore implants <ArrowRight size={16} /></Link>
      </div>
    </div>
  </div>;
}
