"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, RotateCcw, Stethoscope } from "lucide-react";
import { useVisit } from "../../stores/visit";
import { directions } from "../nurse/directions";
import { Emma } from "../nurse/emma";
import { Tooth } from "../ui/brand";

const actions = [
  { id: "treatments", label: "Our Services", icon: Tooth },
  { id: "doctors", label: "Find a dentist", icon: Stethoscope },
  { id: "contact", label: "Opening hours", icon: Clock },
] as const;

const guideBar = `grid grid-cols-3 gap-1 px-2 py-2 [background:var(--home-blue-gradient)]
  sm:flex sm:justify-center sm:gap-3 sm:py-3`;

const guideButton = `hero-action flex min-h-12 flex-col items-center justify-center gap-1.5
  rounded-xl px-1 py-2 text-center text-xs font-semibold leading-tight text-white
  hover:bg-white/10 aria-pressed:bg-white/15 focus-visible:outline-(--turquoise)
  sm:flex-row sm:gap-2 sm:px-5 sm:text-base motion-safe:transition-colors`;

const messageTitle = `emma-message-title font-bold leading-[1.16] tracking-[-.035em] text-balance
  text-(--ink) text-[length:clamp(20px,1.82vw,30px)] max-[621px]:text-[length:clamp(17px,4.1vw,24px)]`;

export function Hero() {
  const action = useVisit((store) => store.action);
  const select = useVisit((store) => store.select);
  const direction = action ? directions[action] : null;

  return <section className="hero book:min-h-[var(--scene-height)] book:grid-rows-[minmax(var(--hero-stage-height),1fr)_auto]
    [--hero-stage-height:clamp(420px,38vw,650px)] relative isolate grid grid-cols-[minmax(0,1fr)]
    grid-rows-[var(--hero-stage-height)_auto] bg-(--section-tint) z-1 max-[621px]:[--hero-stage-height:425px]" aria-labelledby="hero-title">
    <div className="[mask-image:linear-gradient(to_top,var(--home-mask))] [grid-area:1_/_1_/_3_/_2] relative isolate
      overflow-hidden [background:light-dark(#eaf3ff,#101c30)] [container-type:size]">
      <div className="hero-scene absolute -z-3 top-1/2 left-1/2 [translate:-50%_-50%] w-[max(100cqw,240cqh)] aspect-[1920_/_800]
        max-[621px]:left-[54%] max-[621px]:[translate:-54%_-50%]">
        <picture>
          <source type="image/avif" media="(max-width: 621px)" srcSet="/images/clinic/reception-1080.avif" />
          <source type="image/avif" srcSet="/images/clinic/reception-1080.avif 1080w, /images/clinic/reception-1920.avif 1920w" sizes="(max-width: 1080px) 1080px, 100vw" />
          <Image className="clinic-image object-cover [filter:var(--scene-image-filter)]" src="/images/clinic/reception.webp" alt="" fill sizes="(max-width: 621px) 560px, (max-width: 1032px) 1032px, 100vw" quality={65} loading="eager" fetchPriority="high" />
        </picture>
        <div className="absolute inset-0 opacity-[var(--scene-lights-opacity)] pointer-events-none
          [background:radial-gradient(ellipse_4%_10%_at_23.07%_21.5%,#fff8df_7%,#ffcf87b0_20%,#ffb66626_53%,transparent_100%),radial-gradient(ellipse_3.5%_9%_at_29.27%_24.38%,#fff8df_7%,#ffcf87a0_20%,#ffb66626_53%,transparent_100%),radial-gradient(ellipse_3.3%_8%_at_34.38%_26.38%,#fff8df_7%,#ffcf87a0_20%,#ffb66626_53%,transparent_100%),radial-gradient(ellipse_2.8%_4%_at_52.34%_3.63%,#fff2ccbc_7%,#ffd29441_30%,transparent_90%),radial-gradient(ellipse_2.25%_3%_at_51.04%_11.88%,#fff2ccbd_7%,#ffd29437_30%,transparent_90%),radial-gradient(ellipse_1.7%_2.5%_at_50%_18.25%,#fff2ccb0_7%,#ffd29437_30%,transparent_90%),radial-gradient(ellipse_1.5%_2%_at_49.43%_22.63%,#fff2cc96_7%,#ffd29437_30%,transparent_90%)]" aria-hidden="true">
          <div className="absolute inset-0 [filter:drop-shadow(0_3px_6px_#ffc273b0)] before:content-[''] before:absolute
            before:inset-0 before:bg-[#ffdfabbd]
            before:[clip-path:polygon(4.7%_63.5%,10%_64.25%,16%_64%,21%_63%,26%_61.25%,32%_59.1%,37%_57.8%,38.8%_57%,38.8%_57.5%,37%_58.35%,32%_59.65%,26%_61.8%,21%_63.55%,16%_64.55%,10%_64.8%,4.7%_64.05%)]" />
        </div>
      </div>
      <div className="absolute inset-0 -z-2 [background:linear-gradient(light-dark(#102d5352,#102d5326)_12%,light-dark(#081b3466,#081b3447))]" />
      <div className="absolute top-[26%] left-[18%] text-[#fffaf0]
        [filter:drop-shadow(0_0_4px_#fff3da)_drop-shadow(0_0_13px_light-dark(#1969b9,#ffae67))]
        [&_svg]:w-[clamp(32px,4vw,68px)] [&_svg]:h-auto max-[621px]:top-[16%] max-[621px]:left-[5%]" aria-hidden="true"><Tooth /></div>
      <Emma state={direction?.state ?? "idle"} />
      <div id="emma" className={`emma-panel absolute top-[15%] left-[51%] w-[clamp(244px,23vw,390px)] p-[clamp(15px,1.55vw,26px)] border
        border-(--bubble-border) rounded-[22%_30%_29%_24%_/_34%_43%_43%_34%] [background:linear-gradient(115deg,var(--bubble-face),var(--bubble-edge))]
        shadow-[0_12px_32px_#559de04d] scroll-mt-4 before:content-[''] before:absolute before:top-[33%]
        before:right-[calc(100%_-_3px)] before:w-[clamp(19px,2.65vw,46px)] before:h-[clamp(26px,4vw,65px)]
        before:bg-(--bubble-face) before:[clip-path:polygon(100%_0,94%_19%,83%_30%,64%_41%,6%_63%,0_69%,9%_73%,55%_78%,79%_87%,100%_100%)]
        max-[621px]:top-[15%] max-[621px]:left-auto max-[621px]:right-[4%] max-[621px]:w-[clamp(152px,46%,255px)]
        max-[621px]:p-3.5 max-[621px]:rounded-[25px_31px_29px_26px]
        ${action ? `` : `emma-welcome w-[clamp(240px,20.6vw,385px)] pt-[clamp(18px,1.65vw,32px)] pb-[clamp(21px,2.15vw,39px)]
        px-[clamp(22px,2.55vw,46px)] after:content-[''] after:block after:w-[47%] after:h-[clamp(7px,1vw,16px)]
        after:mt-[clamp(9px,1.45vw,25px)] after:mb-0 after:mx-auto after:[border-top:2px_solid_var(--blue)]
        after:rounded-[60%_48%_0_0] after:[transform:rotate(-9deg)] [&_.emma-message-title]:font-[550]
        [&_.emma-message-title]:text-wrap [&_strong]:font-[750] max-[481px]:[&_.emma-message-title]:text-balance`}`} tabIndex={-1}>
        <h1 id="hero-title" className={direction ? "mb-2 text-sm font-bold text-(--ink)" : messageTitle}>
          {!direction && <>Welcome to<br /></>}<strong>Nivora</strong> Dental Clinic
        </h1>
        {action && <div className="flex justify-between items-center gap-1.5 min-h-7 mb-2 text-(--blue) text-[length:clamp(11px,.95vw,14px)] font-[650]">
          <span>Ask Emma</span>
          <button className="shrink-0 grid place-items-center size-9 text-(--blue) rounded-[7px] hover:bg-(--control-surface)" type="button" onClick={() => select(null)} aria-label="Reset Emma’s greeting"><RotateCcw size={15} /></button>
        </div>}
        <div className="emma-message">
          {direction && <p key={action} className={`${messageTitle} motion-safe:animate-settle`}>{direction.title}</p>}
          <p aria-live="polite" className="mt-1.5 text-(--muted) text-[length:clamp(14px,1.12vw,18px)] leading-[1.45] max-[621px]:text-[13px]">
            {direction?.message ?? "How can we help you today?"}
          </p>
        </div>
        {direction?.nextStep && <Link className="inline-flex items-center gap-1.5 mt-3 py-1.5 px-[9px] rounded-[9px] bg-(--control-surface) text-(--blue)
          font-bold text-[13px] leading-[1.25] hover:underline [&_svg]:shrink-0 max-[621px]:text-[13px]" href={direction.nextStep.href}>{direction.nextStep.label} <ArrowRight size={15} /></Link>}
      </div>
    </div>
    <div className="relative z-1 min-w-0 self-end [grid-area:2_/_1]">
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
            <span className="action-icon text-(--turquoise)"><Icon size={21} aria-hidden="true" /></span>
            <span>{label}</span>
          </button>
        ))}
      </div>
    </div>
  </section>;
}
