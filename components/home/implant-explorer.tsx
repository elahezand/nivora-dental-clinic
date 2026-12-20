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
  return <svg ref={model} viewBox="0 0 1024 1536" aria-hidden="true"
    className="mx-auto h-[min(39dvh,350px)] w-full md:h-[min(78dvh,660px)]">
    <defs>
      <image id="implant-art" href={nearby ? artwork.src : undefined} width="1024" height="1536" />
      <clipPath id="crown-cut"><rect width="1024" height="610" /></clipPath>
      <clipPath id="connector-cut"><rect y="610" width="1024" height="320" /></clipPath>
      <clipPath id="body-cut"><rect y="930" width="1024" height="606" /></clipPath>
    </defs>
    <path d="M508 435V1080" stroke="var(--blue)" strokeWidth="3" opacity=".35" strokeDasharray="9 12" />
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
  </svg>;
}

export function ImplantExplorer() {
  const [step, setStep] = useState(0);
  return <div className="mx-auto grid w-[min(90%,1080px)] items-center gap-x-[6%] md:grid-cols-[1fr_1.1fr]">
    <ImplantModel step={step} />
    <div>
      <h2 id="implant-title" className="text-balance">How a dental implant fits together</h2>
      <div className="mt-5 flex border-b border-(--rule) md:mt-9" role="group" aria-label="Implant parts">
        {parts.map(({ title }, i) => <button key={title} aria-pressed={i === step} onClick={() => setStep(i)}
          className="flex-1 border-b-2 border-transparent py-3 text-sm font-semibold text-(--muted) aria-pressed:border-(--blue) aria-pressed:text-(--blue)">
          {title}
        </button>)}
      </div>
      <div aria-live="polite" aria-atomic="true" className="min-h-32 pt-5 md:min-h-40 md:pt-7">
        <div key={step} className="motion-safe:animate-settle">
          <h3><span className="mr-3 text-(--blue)">0{step+1}</span>{parts[step].title}</h3>
          <p className="mt-2 max-w-[43ch] text-pretty md:text-lg">{parts[step].text}</p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2 [&_button]:grid [&_button]:size-11 [&_button]:place-items-center [&_button]:rounded-full [&_button]:border [&_button]:border-(--rule) [&_button:disabled]:opacity-35 [&_button:enabled:hover]:bg-(--control-surface)">
          <button data-part-step="-1" disabled={step === 0} onClick={() => setStep(step-1)} aria-label="Previous part"><ChevronLeft size={20}/></button>
          <button data-part-step="1" disabled={step === parts.length-1} onClick={() => setStep(step+1)} aria-label="Next part"><ChevronRight size={20}/></button>
        </div>
        <Link href="/services#implants" className="inline-flex items-center gap-2 font-semibold text-(--blue) hover:underline">Explore implants <ArrowRight size={17} /></Link>
      </div>
    </div>
  </div>;
}
