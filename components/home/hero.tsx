"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, RotateCcw, Stethoscope } from "lucide-react";
import { useVisit } from "../../stores/visit";
import { directions } from "../nurse/directions";
import { EmmaPlanner } from "../nurse/emma-planner";
import { Emma } from "../nurse/emma";
import { Tooth } from "../ui/brand";

const actions = [
  { id: "treatments", label: "Our Services", icon: Tooth },
  { id: "doctors", label: "Find a dentist", icon: Stethoscope },
  { id: "contact", label: "Opening hours", icon: Clock },
] as const;

const guideBar = `mx-auto grid w-[min(92%,920px)] grid-cols-3 gap-1.5 rounded-full border border-white/75
  bg-white/78 p-1.5 shadow-[0_14px_34px_-10px_#081b3455] backdrop-blur-xl
  ring-1 ring-[#102d53]/8 sm:gap-2 sm:p-2 max-[621px]:rounded-[22px]`;

const guideButton = `hero-action flex min-h-12 flex-col items-center justify-center gap-1.5
  rounded-full px-2 py-2 text-center text-xs font-semibold leading-tight text-[#0f2b4f]
  hover:bg-white/75 aria-pressed:bg-[#0e294b] aria-pressed:text-white aria-pressed:shadow-[0_6px_16px_-6px_#0e294b88]
  focus-visible:outline-[#1e5c94]
  sm:flex-row sm:gap-2.5 sm:px-5 sm:text-[15px] motion-safe:transition-all motion-safe:duration-200
  max-[621px]:rounded-[16px]`;

const messageTitle = `emma-message-title font-bold leading-[1.14] tracking-[-.03em] text-balance
  text-(--ink) text-[length:clamp(21px,1.9vw,31px)] max-[621px]:text-[length:clamp(17px,4.1vw,23px)]`;

export function Hero() {
  const action = useVisit((store) => store.action);
  const select = useVisit((store) => store.select);
  const direction = action ? directions[action] : null;

  return <section className="hero min-h-[var(--scene-height)]
    [--hero-stage-height:clamp(420px,38vw,650px)] relative isolate grid grid-cols-[minmax(0,1fr)]
    bg-(--section-tint) z-1 [clip-path:inset(calc(-1*var(--nav-height))_0_0)] max-[621px]:[--hero-stage-height:425px]" aria-labelledby="hero-title">
    <div className="hero-stage relative isolate grid min-h-[calc(var(--hero-stage-height)+48px)] grid-cols-[minmax(0,1fr)]">
      <div className="hero-backdrop absolute inset-x-0 -top-(--nav-height) bottom-0 -z-2 isolate overflow-hidden
        [background:light-dark(#eaf3ff,#101c30)] [container-type:size]">
      <div className="hero-scene absolute -z-3 top-1/2 left-1/2 [translate:-50%_-50%] w-[max(100cqw,240cqh)] aspect-[1920_/_800]
        max-[621px]:left-[54%] max-[621px]:[translate:-54%_-50%]">
        <picture>
          <source type="image/avif" media="(max-width: 621px)" srcSet="/images/clinic/reception-1080.avif" />
          <source type="image/avif" srcSet="/images/clinic/reception-1080.avif 1080w, /images/clinic/reception-1920.avif 1920w" sizes="(max-width: 1080px) 1080px, 100vw" />
          <Image className="clinic-image object-cover [filter:var(--scene-image-filter)]" src="/images/clinic/reception.webp" alt="" fill sizes="(max-width: 621px) 560px, (max-width: 1032px) 1032px, 100vw" quality={65} loading="eager" fetchPriority="high" />
        </picture>
        <div className="pointer-events-none absolute inset-0 opacity-[var(--scene-lights-opacity)]" aria-hidden="true">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1920 800" preserveAspectRatio="none" fill="url(#banner-lamp-glow)">
            <defs>
              <radialGradient id="banner-lamp-glow">
                <stop offset="7%" stopColor="#fff4d5" />
                <stop offset="26%" stopColor="#ffcf82" stopOpacity=".72" />
                <stop offset="56%" stopColor="#ffb659" stopOpacity=".23" />
                <stop offset="100%" stopColor="#ffb659" stopOpacity="0" />
              </radialGradient>
            </defs>
            <ellipse cx="443" cy="172" rx="77" ry="80" />
            <ellipse cx="562" cy="195" rx="67" ry="72" />
            <ellipse cx="660" cy="211" rx="63" ry="64" />
            <ellipse cx="1005" cy="29" rx="54" ry="32" opacity=".8" />
            <ellipse cx="980" cy="95" rx="43" ry="24" opacity=".8" />
            <ellipse cx="960" cy="146" rx="33" ry="20" opacity=".72" />
            <ellipse cx="949" cy="181" rx="29" ry="16" opacity=".62" />
            <ellipse cx="785" cy="278" rx="35" ry="64" opacity=".58" />
            <ellipse cx="1048" cy="280" rx="35" ry="64" opacity=".58" />
            <ellipse cx="1300" cy="119" rx="125" ry="40" opacity=".42" />
            <ellipse cx="1448" cy="267" rx="69" ry="51" />
            <ellipse cx="1674" cy="24" rx="54" ry="24" opacity=".55" />
          </svg>
          <div className="absolute inset-0 [filter:drop-shadow(0_3px_6px_#ffc273b0)] before:content-[''] before:absolute
            before:inset-0 before:bg-[#ffdfabbd]
            before:[clip-path:polygon(4.7%_63.5%,10%_64.25%,16%_64%,21%_63%,26%_61.25%,32%_59.1%,37%_57.8%,38.8%_57%,38.8%_57.5%,37%_58.35%,32%_59.65%,26%_61.8%,21%_63.55%,16%_64.55%,10%_64.8%,4.7%_64.05%)]" />
        </div>
        <div className="pointer-events-none absolute top-[35.5%] left-[22.65%] -translate-1/2 text-[#fffaf0] max-[621px]:hidden
          [filter:drop-shadow(0_0_4px_light-dark(transparent,#fff3dab3))_drop-shadow(0_0_12px_light-dark(transparent,#ffae6773))]
          [&_svg]:w-[clamp(32px,4vw,64px)] [&_svg]:h-auto" aria-hidden="true"><Tooth /></div>
      </div>
      <div className="absolute inset-0 -z-2 [background:linear-gradient(180deg,light-dark(#0c274861,#0b1d3640)_0%,light-dark(#0a213d42,#081b3438)_52%,light-dark(#07183075,#07162b6b)_100%)]" />
      </div>
      <div className="relative [grid-area:1_/_1] [container-type:size]">
      <Emma state={direction?.state ?? "idle"} />
      <div id="emma" className="emma-panel emma-welcome absolute top-[12%] left-[53%] w-[clamp(270px,23vw,395px)] sm:px-7 sm:py-6.5 p-[clamp(16px,1.6vw,26px)] border
        border-(--bubble-border) rounded-[28px_28px_28px_8px] [background:linear-gradient(145deg,var(--bubble-face),var(--bubble-edge))]
        backdrop-blur-xl shadow-[0_20px_48px_-20px_#0821444d,0_1px_0_#ffffff80_inset] scroll-mt-4
        max-[621px]:top-[14%] max-[621px]:left-auto max-[621px]:right-[4%] max-[621px]:w-[clamp(170px,49%,260px)]
        max-[621px]:p-3.5 max-[621px]:rounded-[22px_22px_22px_6px]
        [&_.emma-message-title]:font-[550] [&_strong]:font-[750]" tabIndex={-1}>
        <h1 id="hero-title" className={messageTitle}>
          Welcome to<br /><strong>Nivora</strong> Dental Clinic
        </h1>
        {action && <div className="flex justify-between items-center gap-1.5 min-h-7 mt-2 mb-1.5 text-(--blue) text-[length:clamp(11px,.95vw,13.5px)] font-semibold">
          <span>Ask Emma</span>
          <button className="shrink-0 grid place-items-center size-8 text-(--blue) rounded-full hover:bg-(--control-surface) motion-safe:transition-colors" type="button" onClick={() => select(null)} aria-label="Reset Emma’s greeting"><RotateCcw size={14} /></button>
        </div>}
        <div className="emma-message">
          {direction && <p key={action} className="text-sm font-semibold text-(--ink) motion-safe:animate-settle">{direction.title}</p>}
          <p aria-live="polite" className="mt-1.5 text-(--muted) text-[length:clamp(14px,1.1vw,17px)] leading-[1.5] max-[621px]:text-[13px]">
            {direction?.message ?? "I’m Emma. Let’s find a time that works for you."}
          </p>
        </div>
        {!direction && <div className="mt-3.5"><EmmaPlanner /></div>}
        {direction?.nextStep && <Link className="inline-flex items-center gap-1.5 mt-3.5 py-2 px-3.5 rounded-full bg-(--control-surface) text-(--blue)
          font-semibold text-[13px] leading-[1.25] hover:bg-(--blue) hover:text-white motion-safe:transition-colors [&_svg]:shrink-0 max-[621px]:text-[13px]" href={direction.nextStep.href}>{direction.nextStep.label} <ArrowRight size={15} /></Link>}
      </div>
      </div>
    <div className="hero-guide absolute inset-x-0 bottom-[clamp(16px,2.4vw,32px)] z-1 min-w-0">
      <div role="group" aria-label="Ask Emma for help" className={guideBar}>
        {actions.map(({ id, label, icon: Icon }) => (
          <button key={id} type="button" className={guideButton} aria-controls="emma"
            aria-pressed={action === id} onClick={() => {
              select(action === id ? null : id);
              document.getElementById("emma")?.scrollIntoView({
                block: "nearest",
                behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
              });
            }}>
            <span className={`action-icon ${action === id ? "text-(--turquoise)" : "text-[#1e5c94]"}`}><Icon size={20} aria-hidden="true" /></span>
            <span>{label}</span>
          </button>
        ))}
      </div>
    </div>
    </div>
  </section>;
}
