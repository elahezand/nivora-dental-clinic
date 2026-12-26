"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

const parts = [
  { title: "Crown", text: "The visible part of the tooth. Its shape and shade are designed to match the teeth beside it.",
    top: 0, height: 610, marker: { x: 846, y: 318 }, lift: -18 },
  { title: "Abutment", text: "The connector beneath the crown. It joins the crown to the implant body.",
    top: 610, height: 320, marker: { x: 658, y: 806 }, lift: 0 },
  { title: "Implant body", text: "The threaded base sits in the jawbone and supports the connector and crown above it.",
    top: 930, height: 606, marker: { x: 645, y: 1110 }, lift: 18 },
];

const artwork = "/images/clinic/implant-parts.webp";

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
  const { marker, lift } = parts[step];
  return <div className="implant-model relative [background:radial-gradient(ellipse_48%_49%_at_50%_50%,light-dark(#dceaf8,#1b3453),light-dark(#ebf3fb,#182b45)_46%,transparent_100%)] px-2 py-1.5
    md:col-start-1 md:row-span-2 md:row-start-1 md:py-4">
    <svg ref={model} viewBox="106 -28 930 1592" aria-hidden="true"
      className="mx-auto h-[clamp(185px,30svh,260px)] w-full md:h-[min(64dvh,560px)]">
      <defs>
        {parts.map(({ top, height }) => <clipPath key={top} id={`implant-part-${top}`}>
          <rect y={top} width="1024" height={height} />
        </clipPath>)}
      </defs>
      {nearby && parts.map(({ top, lift }, index) => <g key={top}
        className="motion-safe:transition-[transform,opacity] motion-safe:duration-300"
        style={{ transform: `translateY(${index === step ? lift : 0}px)`, opacity: index === step ? 1 : .86 }}>
        <image href={artwork} width="1024" height="1536" clipPath={`url(#implant-part-${top})`} />
      </g>)}
      {nearby && <g key={step} transform={`translate(0 ${marker.y + lift})`} className="motion-safe:animate-settle">
        <path d={`M${marker.x} 0H910L956-47`} stroke="var(--blue)" strokeWidth="5" fill="none" />
        <circle cx={marker.x} r="15" fill="var(--blue)" stroke="var(--surface)" strokeWidth="6" />
        <circle cx="974" cy="-66" r="38" fill="var(--surface)" stroke="var(--blue)" strokeWidth="4" />
        <text x="974" y="-66" dominantBaseline="central" textAnchor="middle" fontSize="40" fontWeight="700" fill="var(--blue)">{step + 1}</text>
      </g>}
    </svg>
  </div>;
}

export function ImplantExplorer() {
  const [step, setStep] = useState(0);
  return <div className="mx-auto grid w-[min(92%,1100px)] items-center gap-y-2.5 md:grid-cols-[1fr_1.08fr] md:gap-x-[6%] md:gap-y-2">
    <h2 id="implant-title" className="mb-1 text-center text-balance text-(--blue) md:col-start-2 md:row-start-1 md:self-end md:text-left">How a dental implant fits together</h2>
    <ImplantModel step={step} />
    <div className="min-w-0 md:col-start-2 md:row-start-2 md:self-start">
      <div className="flex gap-1 rounded-full border border-(--rule) bg-(--surface-soft) p-1.5 shadow-(--shadow-soft) md:mt-5 md:gap-1.5" role="group" aria-label="Implant parts">
        {parts.map(({ title }, i) => <button key={title} aria-pressed={i === step} onClick={() => setStep(i)}
          className="min-h-11 flex-1 rounded-full px-1.5 py-2 text-sm leading-tight font-semibold text-(--muted) motion-safe:transition-all motion-safe:duration-200 sm:px-3
          hover:text-(--ink) aria-pressed:bg-(--home-navy) aria-pressed:text-white aria-pressed:shadow-[0_6px_16px_-6px_#0e294b80]">
          {title}
        </button>)}
      </div>
      <div aria-live="polite" aria-atomic="true" className="implant-detail mt-3 min-h-0 rounded-[18px] border border-(--rule) bg-(--surface) p-4 shadow-(--shadow-soft) md:mt-5 md:min-h-40 md:rounded-[22px] md:p-7">
        <div key={step} className="motion-safe:animate-settle">
          <h3 className="flex items-center gap-3">
            <span className="inline-grid size-8 place-items-center rounded-full bg-(--surface-tint) text-sm font-bold text-(--blue)">0{step+1}</span>
            {parts[step].title}
          </h3>
          <p className="mt-2.5 max-w-[44ch] text-pretty md:text-[17px]">{parts[step].text}</p>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2.5 md:mt-5 md:gap-3">
        <div className="flex gap-2.5 [&_button]:grid [&_button]:size-11 [&_button]:place-items-center [&_button]:rounded-full [&_button]:border [&_button]:border-(--rule) [&_button]:bg-(--surface) [&_button]:shadow-(--shadow-soft) [&_button:disabled]:opacity-35 motion-safe:[&_button]:transition-colors [&_button:enabled:hover]:bg-(--control-surface) [&_button:enabled:hover]:border-(--blue)">
          <button data-part-step="-1" disabled={step === 0} onClick={() => setStep(step-1)} aria-label="Previous part"><ChevronLeft size={19}/></button>
          <button data-part-step="1" disabled={step === parts.length-1} onClick={() => setStep(step+1)} aria-label="Next part"><ChevronRight size={19}/></button>
        </div>
        <Link href="/services#implants" className="implant-action inline-flex items-center gap-2 rounded-full bg-[light-dark(var(--home-navy),#285782)] px-5 py-2.5 text-sm font-semibold text-white motion-safe:transition-colors hover:bg-[#1a4978]">Explore implants <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    </div>
  </div>;
}
