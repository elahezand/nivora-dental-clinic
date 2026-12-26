import { ImplantExplorer } from "./implant-explorer";
import { contactLink, headingLabel, interiorLink, planLink, sectionBase, sectionHeading, sectionHeadingWithMarks } from "../ui/classes";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ClipboardList, Images, MapPin, MessagesSquare, Plus } from "lucide-react";
import { clinicRooms } from "../clinic/gallery";
import { DentistSlider } from "./dentist-slider";
import { DentalScanner } from "./dental-scanner";
import { FaqList } from "./faq-list";
import { DentureShowcase } from "./denture-showcase";
import { ServiceExplorer } from "./service-explorer";
import { VisitJourney } from "./visit-journey";
import { ChildrenPractice } from "./children-practice";
import { VeneersCompare } from "./veneers-compare";

const visitSteps = [
  { title: "Choose a reason for your visit", description: "Start with a service that matches what you’d like to discuss, from a routine checkup to cosmetic care.", icon: ClipboardList, href: "/services", action: "Browse services" },
  { title: "Prepare your questions", description: "Note what brought you in and what you’d like to understand about next steps, timing, or costs.", icon: MessagesSquare, href: "/first-visit", action: "Open the visit guide" },
  { title: "Check clinic details", description: "Visit the contact page for updates on the clinic’s location, opening hours, and reception details.", icon: MapPin, href: "/contact", action: "See hours and location" },
];

const galleryActions = [
  { href: "/gallery", label: "View gallery" },
  { href: `/gallery#${clinicRooms[0].id}`, label: clinicRooms[0].title },
  { href: `/gallery#${clinicRooms[1].id}`, label: clinicRooms[1].title },
  { href: "/about", label: "About the clinic" },
];

const comparisonSection = `${sectionBase} comparison-section book:grid book:content-center book:justify-items-center text-center
  bg-(--section-base) px-[6%] py-[clamp(28px,4.2dvh,56px)]
  book:min-[900px]:[@media(min-height:680px)]:h-(--scene-height)
  book:min-[900px]:[@media(min-height:680px)]:grid-rows-[auto_minmax(0,1fr)_auto]`;
const comparisonLayout = `comparison-layout mx-auto mt-1 mb-7 grid max-w-310 min-w-0 items-center gap-[4%]
  book:min-[900px]:[@media(min-height:680px)]:my-0 book:min-[900px]:[@media(min-height:680px)]:self-center
  min-[900px]:w-full min-[900px]:gap-[clamp(14px,1.35vw,22px)] min-[900px]:[--comparison-visual-max:440px]
  book:min-[900px]:[@media(min-height:680px)]:[--comparison-visual-max:clamp(210px,calc(var(--scene-height)_-_230px),440px)]
  grid-cols-[1fr_minmax(230px,46%)_1fr]
  [&_h3]:text-(--blue) [&_p]:mt-2.5 [&_p]:text-pretty
  max-[681px]:max-w-[410px] max-[681px]:grid-cols-1 max-[681px]:gap-4
  max-[681px]:[&>:nth-child(2)]:row-start-1 max-[681px]:[&>:nth-child(2)]:justify-self-center
  max-[681px]:[&_p]:mt-2`;
const comparisonCard = "comparison-card min-w-0 rounded-[22px] border border-(--rule) bg-(--surface) p-5 text-left shadow-(--shadow-soft) sm:px-6 sm:py-7";
const veneerDetails = `${comparisonCard} min-[900px]:col-start-2 min-[900px]:rounded-none min-[900px]:border-0!
  min-[900px]:bg-transparent min-[900px]:p-0! min-[900px]:shadow-none`;
const sectionActionRow = "mx-auto flex w-fit justify-center border-t border-(--rule) pt-4";

export function ClinicOverview() {
  return <div className="home-overview relative z-2 isolate grid grid-cols-[minmax(0,1fr)] gap-(--slide-gap) pt-[clamp(18px,2vw,28px)] pb-(--slide-gap)
    [--slide-gap:clamp(14px,1.6vw,22px)] max-[767px]:[--slide-gap:0px] book:min-[900px]:[--slide-gap:0px] [--section-inset:clamp(16px,2.4dvh,32px)] [&>section]:overflow-clip
    book:[&>section:not(.home-gallery)]:min-h-[var(--scene-height)] book:min-[900px]:[&>section:not(#care,#veneers,.home-gallery)]:h-[var(--scene-height)] book:[&>section]:relative">
    <section id="care" className={`${sectionBase} book:min-h-[var(--scene-height)] book:grid book:items-center relative py-[clamp(20px,3dvh,44px)] px-[max(2%,calc((100%_-_1440px)_/_2))]
      bg-(--section-base) text-(--section-ink) [--muted:var(--section-muted)]`} aria-labelledby="home-services-title">
      <ServiceExplorer />
    </section>

    <section className={`${sectionBase} home-doctors
      bg-(--section-base)
      [&_.home-section-heading]:m-0 [&_.home-section-heading]:pb-[clamp(20px,2.9dvh,36px)]
      [&_.home-section-heading]:px-[5%]`} aria-labelledby="home-doctors-title">
      <div className="doctor-stage py-[var(--section-inset)] book:min-h-[var(--scene-height)] book:flex book:flex-col book:justify-center">
        <header className={sectionHeading}>
          <div className={headingLabel}>
            <h2 id="home-doctors-title"><span>Meet our dentists</span></h2>
            <p>Find someone you’d feel comfortable talking to.</p>
          </div>
        </header>
        <div className="py-0 px-[4%] text-(--ink)">
          <DentistSlider />
        </div>
      </div>
    </section>

    <section className={`${sectionBase} home-gallery grid content-center gap-[clamp(16px,2.6dvh,28px)]
      bg-(--section-base) px-[5%] py-[clamp(22px,3.4dvh,44px)] text-(--section-ink) max-md:gap-3`} aria-labelledby="home-gallery-title">
      <header className={sectionHeadingWithMarks}>
        <div className={headingLabel}>
          <h2 id="home-gallery-title"><span>Inside Nivora</span></h2>
          <p>Take a look around before you visit.</p>
        </div>
      </header>
      <div className="home-gallery-image mx-auto w-full max-w-250 overflow-hidden rounded-[var(--card-radius)] border border-(--rule) bg-(--surface-tint) shadow-(--shadow-soft)">
        <div className="photo-lamps relative aspect-[16/8] max-h-[min(46dvh,420px)] w-full max-md:aspect-[4/5] max-md:max-h-[47svh]">
          <Image src="/images/clinic/waiting-lounge-photoreal.webp" alt="Waiting lounge with a cream sofa looking into the glass treatment room" fill sizes="(max-width: 1100px) 90vw, 1000px" className="object-cover object-center" />
        </div>
      </div>
      <nav className="home-gallery-links mx-auto flex w-full max-w-250 flex-wrap items-center justify-center gap-x-5 gap-y-2
        max-md:grid max-md:grid-cols-2 max-md:justify-items-center max-md:gap-x-2 max-md:gap-y-1"
        aria-label="Explore the clinic">
        {galleryActions.map(({ href, label }, index) => <Link key={href} href={href}
          className={`inline-flex min-h-11 items-center gap-2 leading-tight whitespace-nowrap motion-safe:transition-colors max-md:whitespace-normal max-md:text-center
            ${index
              ? "text-[15px] font-medium text-(--blue) hover:underline max-md:text-sm"
              : `${planLink} max-md:px-3`}`}>
          {index === 0 && <Images size={16} aria-hidden="true" className="shrink-0" />}
          <span>{label}</span>
          {index === 0 && <ArrowRight size={15} aria-hidden="true" className="shrink-0" />}
        </Link>)}
      </nav>
    </section>

    <section className={`${sectionBase} home-implant grid items-center bg-(--section-base) py-6`} aria-labelledby="implant-title">
      <ImplantExplorer />
    </section>

    <section id="dentures" className={comparisonSection} aria-labelledby="dentures-title">
      <header className={sectionHeading}>
        <div className={headingLabel}>
          <h2 id="dentures-title">Full and partial dentures</h2>
          <p>Compare the two options or ask about the fit of your current dentures.</p>
        </div>
      </header>
      <div className={`denture-comparison ${comparisonLayout} min-[900px]:grid-cols-[minmax(0,1fr)_min(36%,var(--comparison-visual-max))_minmax(0,1fr)]`}>
        <div className={comparisonCard}>
          <h3>Full dentures</h3>
          <p>Replace all the teeth in the upper jaw, lower jaw or both.</p>
          <p className="hidden min-[900px]:block">
            Ask your dentist how the fit is checked, what to expect while getting used to them, and when to come back for an adjustment.
          </p>
        </div>
        <DentureShowcase />
        <div className={comparisonCard}>
          <h3>Partial dentures</h3>
          <p>Fill gaps where some teeth are missing, alongside your natural teeth.</p>
          <p className="hidden min-[900px]:block">
            Bring up where you want to fill gaps and ask how the partial would fit around the teeth you still have. If you already wear one, tell us where it feels loose or uncomfortable.
          </p>
        </div>
      </div>
      <div className={`${sectionActionRow} max-md:pt-1.5`}>
        <Link className={interiorLink} href="/services#dentures">Explore denture options <ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
    </section>

    <section id="veneers" className={comparisonSection} aria-labelledby="home-veneers-title">
      <header className={sectionHeading}>
        <div className={headingLabel}>
          <h2 id="home-veneers-title"><span>Veneers &amp; composite bonding</span></h2>
          <p>Compare two ways to change the shape or shade of your smile.</p>
        </div>
      </header>
      <div className={`${comparisonLayout} min-[900px]:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]
        min-[900px]:gap-x-[clamp(24px,4vw,60px)] min-[900px]:gap-y-4
        min-[900px]:[&>figure]:col-start-1 min-[900px]:[&>figure]:row-span-2 min-[900px]:[&>figure]:row-start-1`}>
        <div className={`${veneerDetails} min-[900px]:row-start-1 min-[900px]:self-end`}>
          <h3>Porcelain veneers</h3>
          <p>Ask how you’d choose the shape and shade.</p>
          <p className="hidden min-[900px]:block">
            Bring a few examples of the smile you have in mind. At your consultation, ask about tooth preparation, the number of visits, and what the estimate includes.
          </p>
        </div>
        <VeneersCompare />
        <div className={`${veneerDetails} min-[900px]:row-start-2 min-[900px]:self-start min-[900px]:border-t! min-[900px]:pt-4!`}>
          <h3>Composite bonding</h3>
          <p>Discuss the small changes you’d like to make.</p>
          <p className="hidden min-[900px]:block">
            Point out a chip, gap, or uneven edge you’d like to discuss. Ask how the shade would match nearby teeth and what maintenance might look like over time.
          </p>
        </div>
      </div>
      <div className={`${sectionActionRow} max-md:pt-1.5`}>
        <Link className={interiorLink} href="/book?service=veneers">Plan a demo consultation <ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
    </section>

    <section id="kids" className={`${sectionBase} home-kids [--section-base:var(--surface-tint)] relative isolate grid content-center items-center justify-center gap-3
      bg-(--section-base) px-[5%] py-4 max-[359px]:py-2 md:max-[899px]:grid-cols-[minmax(0,410px)_minmax(0,530px)] md:gap-x-[6vw] md:gap-y-4
      min-[900px]:grid-cols-[minmax(0,410px)_min(57%,640px)]`}
      aria-labelledby="kids-title">
      <header className={`${sectionHeading} max-md:mb-1! max-[359px]:[&&_h2]:text-[23px] md:col-span-full md:row-start-1`}>
        <div className={headingLabel}>
          <h2 id="kids-title"><span>Children’s dentistry</span></h2>
          <p>A playful way to help your child feel more at home before their first checkup.</p>
        </div>
      </header>
      <div className="min-w-0 md:col-start-2 md:row-start-2">
        <ChildrenPractice />
      </div>
      <div className="text-center md:col-start-1 md:row-start-2 md:self-center md:text-left">
        <div className="md:rounded-[22px] md:border md:border-(--rule) md:bg-(--surface) md:p-7 md:shadow-(--shadow-soft)">
          <p className="mx-auto mb-2 max-w-[42ch] text-pretty text-sm md:mx-0 md:mb-4 md:text-base">
            Ask us about baby teeth, brushing routines, or how we introduce the chair and mirror at a first checkup.
          </p>
          <dl className="mx-auto mb-2 grid max-w-100 grid-cols-2 gap-2.5 border-t border-(--rule) pt-2.5 text-left md:mx-0 md:mb-0 md:gap-4 md:pt-3">
            <div>
              <dt className="flex items-center gap-1.5 text-sm font-semibold text-(--blue)">
                <span className="grid shrink-0 place-items-center md:size-8 md:rounded-full md:bg-(--surface-tint)"><ClipboardList size={15} aria-hidden="true" /></span>
                Before the visit
              </dt>
              <dd className="mt-0.5 text-xs leading-snug text-(--muted) md:mt-2 md:text-sm">Play dentist with a favorite toy. Count its teeth, then swap roles.</dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-sm font-semibold text-(--blue)">
                <span className="grid shrink-0 place-items-center md:size-8 md:rounded-full md:bg-(--surface-tint)"><MessagesSquare size={15} aria-hidden="true" /></span>
                At the clinic
              </dt>
              <dd className="mt-0.5 text-xs leading-snug text-(--muted) md:mt-2 md:text-sm">Tell the team what helps and agree on a signal if your child wants a pause.</dd>
            </div>
          </dl>
        </div>
        <Link className={`${interiorLink} md:mx-0 md:mt-3`} href="/book?service=kids">Book a child’s checkup <ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
    </section>

    <section id="consultation" className={`${sectionBase} home-consultation grid content-center grid-cols-[minmax(0,490px)_minmax(0,680px)] gap-[4vw] items-center justify-center
      bg-(--section-base) [--ink:var(--section-ink)]
      py-[clamp(16px,2.5dvh,32px)] px-[6%] [&_.home-plan-link]:[background:var(--primary-action)]
      [&_.home-plan-link]:text-white [&_.home-plan-link:hover]:bg-[var(--home-navy)]
      motion-safe:[&[data-offscreen]_.consultation-scan::after]:[animation-play-state:paused]
      max-[761px]:grid-cols-[minmax(0,480px)] max-[761px]:gap-0`} aria-labelledby="consultation-title">
      <div className="consultation-copy py-[clamp(20px,3dvh,44px)] [&_h2]:mb-4 [&_h2]:font-sans [&_h2]:text-(--blue) [&_h2]:text-[12.5px]
        [&_h2]:font-semibold [&_h2]:tracking-[.16em] [&_h2]:uppercase [&_figcaption]:mt-4.5 [&_figcaption]:mb-7 [&_figcaption]:mx-0
        [&_figcaption]:text-(--blue)
        [&_figcaption]:text-[clamp(17px,1.3vw,20px)] [&_figcaption]:leading-tight [&_figcaption]:font-semibold [&_figcaption]:tracking-tight
        [&_figure]:m-0 [&_blockquote]:m-0 [&_blockquote]:font-heading
        [&_blockquote]:text-[length:clamp(26px,2.7vw,40px)] [&_blockquote]:font-semibold
        [&_blockquote]:leading-[1.18] [&_blockquote]:tracking-[-.02em] [&_blockquote]:text-balance
        [&_blockquote]:text-(--ink) max-[761px]:pt-0 max-[761px]:pb-5 max-[761px]:px-0 max-[761px]:text-center">
        <h2 id="consultation-title">Your first consultation</h2>
        <figure>
          <blockquote>“Before we look at your teeth, we want to hear what brought you in.”</blockquote>
          <figcaption>Nivora Dental Team</figcaption>
        </figure>
        <Link className={planLink} href="/book">
          Book your first visit <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
      <div className="consultation-monitor relative aspect-[640_/_420] self-center">
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 640 420" aria-hidden="true">
          <defs>
            <linearGradient id="unit-metal">
              <stop stopColor="#8396ac"/><stop offset=".18" stopColor="#d9e4ef"/>
              <stop offset=".43" stopColor="#fff"/><stop offset=".8" stopColor="#c5d1de"/><stop offset="1" stopColor="#8293aa"/>
            </linearGradient>
            <radialGradient id="unit-hinge" cx=".32" cy=".24" r=".77">
              <stop stopColor="white"/><stop offset=".72" stopColor="#e0e9f2"/><stop offset="1" stopColor="#96a8bd"/>
            </radialGradient>
            <g id="unit-joint">
              <circle r="32" fill="url(#unit-hinge)" stroke="#8395a9"/>
              <circle r="20" fill="#95aabe"/><circle r="18" fill="url(#unit-hinge)"/>
              <circle r="6" fill="#5288a4"/>
            </g>
          </defs>
          <rect x="551" y="284" width="54" height="136" fill="url(#unit-metal)"/>
          <rect x="546" y="351" width="64" height="69" rx="5" fill="url(#unit-metal)"/>
          <path d="M546 363h64" stroke="#27628b" strokeWidth="6"/>
          <rect x="-20" width="40" height="205" transform="translate(578 288) rotate(137)" fill="url(#unit-metal)"/>
          <rect x="-17" width="34" height="172" transform="translate(438 138) rotate(71)" fill="url(#unit-metal)"/>
          <use href="#unit-joint" x="578" y="288"/>
          <use href="#unit-joint" x="438" y="138"/>
        </svg>
        <div className="absolute inset-[12%_27%_19%_0] rounded-[6%_/_10%]
          [background:linear-gradient(165deg,light-dark(white,#bccfe1),light-dark(#e4edf6,#889eb5)_62%,light-dark(#bacbdb,#526980))]
          shadow-[inset_0_0_0_1px_#93a9bc,3px_5px_0_#95a9be,6px_7px_0_#647b94,5px_16px_22px_#09274d27]
          [transform:perspective(1000px)_rotateY(-10deg)_rotateZ(-2deg)] after:content-[''] after:absolute
          after:bottom-[4%] after:right-[8%] after:w-[2%] after:aspect-square after:bg-[#15a594] after:rounded-full
          after:shadow-[-14px_0_#92a9be,-28px_0_#92a9be]">
          <div className="consultation-scan absolute inset-[6%_4%_10%] overflow-hidden bg-[#071827]
            [border:clamp(4px,.65vw,10px)_solid_#101a25] rounded-[4%_/_7%] [&_img]:object-cover
            motion-safe:after:content-[''] motion-safe:after:absolute motion-safe:after:inset-[0_100%_0_-18%]
            motion-safe:after:[border-right:2px_solid_#a5f4ff]
            motion-safe:after:[background:linear-gradient(90deg,transparent,#57dfff44)]
            motion-safe:after:animate-[scan-teeth_7s_ease-in-out_infinite]">
            <Image src="/images/clinic/dental-radiograph.webp" fill sizes="(max-width: 760px) min(76vw, 420px), min(38vw, 580px)"
              alt="Panoramic dental X-ray on a chairside monitor" />
          </div>
        </div>
      </div>
    </section>

    <section className={`${sectionBase} home-visit grid content-center bg-(--section-base) text-(--section-ink)
      [--muted:var(--section-muted)] text-center
      book:min-[900px]:[@media(min-height:680px)]:grid-rows-[auto_minmax(0,1fr)_auto]
      [html[data-mobile-pages]_&]:grid-rows-[auto_minmax(min-content,1fr)_auto]
      [&>div]:self-center
      py-[clamp(20px,3.2dvh,48px)] max-[721px]:py-6 px-[5%]`} aria-labelledby="home-visit-title">
      <header className={`${sectionHeadingWithMarks} [html[data-mobile-pages]_&]:static!`}>
        <div className={headingLabel}>
          <h2 id="home-visit-title"><span>Getting ready for your first visit</span></h2>
          <p>Bring your questions. We’ll take it one step at a time.</p>
        </div>
      </header>
      <VisitJourney>
        <ol className="[&&_p]:text-[15px] [&&_p]:mt-[7px] grid grid-cols-3 max-w-285 mt-[clamp(28px,3vw,42px)] mb-0 mx-auto
          [&_li]:relative [&_li]:px-[6%] [&_li:not(:last-child)::after]:content-['']
          [&_li:not(:last-child)::after]:absolute [&_li:not(:last-child)::after]:top-8
          [&_li:not(:last-child)::after]:left-[calc(50%_+_46px)]
          [&_li:not(:last-child)::after]:w-[calc(100%_-_92px)]
          [&_li:not(:last-child)::after]:[border-top:2px_dashed_light-dark(#a2c9bd,#41736c)] max-[721px]:grid-cols-[1fr]
          max-[721px]:gap-7 max-[721px]:max-w-110 max-[721px]:text-left max-[721px]:[&_li]:grid
          max-[721px]:[&_li]:grid-cols-[52px_1fr] max-[721px]:[&_li]:gap-4.5 max-[721px]:[&_li]:p-0
          max-[721px]:[&_li:not(:last-child)::after]:inset-[64px_auto_-16px_25px]
          max-[721px]:[&_li:not(:last-child)::after]:w-0 max-[721px]:[&_li:not(:last-child)::after]:[border-top:0]
          max-[721px]:[&_li:not(:last-child)::after]:[border-left:2px_dashed_light-dark(#a2c9bd,#41736c)]">
          {visitSteps.map(({ title, description, icon: Icon, href, action }, index) => <li key={title}>
            <span className="visit-icon grid place-items-center w-16 h-16 mt-0 mb-5 mx-auto rounded-full bg-(--home-navy) text-white
              shadow-[0_0_0_7px_light-dark(#e5f1ed,#183936),0_10px_20px_-8px_#0e294b66] max-[721px]:w-13 max-[721px]:h-13 max-[721px]:m-0" aria-hidden="true"><Icon size={25} /></span>
            <div>
              <span className="visit-step-number inline-block mb-2 rounded-full bg-(--surface-tint) px-2.5 py-0.5 text-[11.5px] font-bold text-(--blue) uppercase tracking-[.12em]">Step {String(index + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <Link href={href} className="mt-3 hidden min-h-11 items-center gap-1.5 font-semibold text-(--blue) hover:underline md:inline-flex">
                {action} <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </li>)}
        </ol>
      </VisitJourney>
      <nav aria-label="First visit resources" className={`${sectionActionRow} mt-[clamp(18px,2.8dvh,32px)] flex-wrap gap-x-8 gap-y-3`}>
        <Link href="/first-visit" className={interiorLink}>Read the first visit guide <ArrowRight size={16} aria-hidden="true" /></Link>
      </nav>
    </section>

    <section className={`${sectionBase} home-faq book:content-center [--muted:var(--section-muted)]
      text-(--section-ink) bg-(--section-base)
        py-[clamp(24px,3.5dvh,48px)] book:py-[clamp(14px,2.2dvh,28px)] px-[5%] grid
      grid-cols-[minmax(0,440px)_minmax(0,670px)] justify-center items-center gap-x-[clamp(28px,5vw,80px)]
      [&_.home-section-heading]:col-span-full [&_details]:rounded-[18px] [&_details]:border [&_details]:border-transparent
      [&_details]:bg-(--surface) [&_details]:px-5 [&_details]:shadow-(--shadow-soft) [&_details[open]]:border-(--rule)
      [&_summary]:flex [&_summary]:justify-between [&_summary]:items-center [&_summary]:gap-3.5 [&_summary]:min-h-14
      [&_summary]:py-3 [&_summary]:cursor-pointer [&_summary]:[list-style:none] [&_summary]:font-semibold
      [&_summary:hover]:text-(--blue) motion-safe:[&_summary]:transition-colors
      motion-safe:[&_summary]:duration-200 [&_summary::-webkit-details-marker]:hidden
      [&_summary_svg]:[box-sizing:content-box] [&_summary_svg]:p-[7px] [&_summary_svg]:rounded-full
      [&_summary_svg]:text-(--blue) [&_summary_svg]:bg-(--surface-tint)
      [&_summary_svg]:shrink-0 [&_details[open]_summary_svg]:[rotate:45deg]
      [&_details[open]_summary_svg]:bg-(--home-navy) [&_details[open]_summary_svg]:text-white
      [&_details_p]:max-w-[62ch] [&_details_p]:pt-0 [&_details_p]:pb-5 [&_details_p]:pl-0 [&_details_p]:pr-6
      [&_details_a]:text-(--blue) [&_details_a]:underline
      motion-safe:[&_summary_svg]:[transition:rotate_.22s,background-color_.22s,color_.22s]
      motion-safe:[&_details[open]_p]:animate-[faq-reveal_.24s_ease-out] max-[761px]:grid-cols-[minmax(0,560px)]
      max-[761px]:[&_summary]:min-h-15`} aria-labelledby="home-faq-title">
      <header className={sectionHeading}>
        <div className={headingLabel}>
          <h2 id="home-faq-title"><span>Common questions</span></h2>
          <p>Find answers about booking, services, and your first visit.</p>
        </div>
      </header>
      <div className="faq-intro grid justify-items-center gap-5 text-center
        book:[&>:first-child]:max-w-[max(200px,calc(var(--scene-height)_-_265px))]
        book:max-[761px]:[&>:first-child]:max-w-[max(145px,calc(var(--scene-height)_-_580px))]
        [&_.home-contact-link]:[background:var(--primary-action)] [&_.home-contact-link]:text-white
        [&_.home-contact-link]:rounded-full [&_.home-contact-link]:px-6
        [&_.home-contact-link:hover]:bg-[var(--home-navy)] max-[761px]:mb-7">
        <DentalScanner />
        <Link className={contactLink} href="/contact">
          Contact us <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
      <FaqList>
        <details>
          <summary>Can I book online? <Plus size={18} aria-hidden="true" /></summary>
          <p>You can <Link href="/book">try a demo booking</Link> with a sample dentist. This saves a visit in this tab only and does not reserve a real appointment.</p>
        </details>
        <details>
          <summary>Where should I start if I’m unsure which service I need? <Plus size={18} aria-hidden="true" /></summary>
          <p>Read the <Link href="/services">service descriptions</Link> and use them to prepare questions for your visit.</p>
        </details>
        <details>
          <summary>Where can I find the clinic’s address and hours? <Plus size={18} aria-hidden="true" /></summary>
          <p>See the <Link href="/contact">contact and location page</Link> for the sample address, hours and reception details.</p>
        </details>
        <details>
          <summary>Can I access appointments or records online? <Plus size={18} aria-hidden="true" /></summary>
          <p>In the <Link href="/portal">patient portal</Link> you can manage a demo visit and see a sample history. Real patient records are not connected.</p>
        </details>
      </FaqList>
    </section>

  </div>;
}
