import { ImplantExplorer } from "./implant-explorer";
import { contactLink, headingLabel, interiorLink, planLink, sectionBase, sectionHeading } from "../ui/classes";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ClipboardList, Images, Info, MapPin, MessagesSquare, Plus, ScanLine, Stethoscope } from "lucide-react";
import { clinicRooms } from "../clinic/gallery";
import { DentistSlider } from "./dentist-slider";
import { DentalScanner } from "./dental-scanner";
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
  { href: "/gallery", label: "View gallery", icon: Images },
  { href: `/gallery#${clinicRooms[0].id}`, label: clinicRooms[0].title, icon: Stethoscope },
  { href: `/gallery#${clinicRooms[1].id}`, label: clinicRooms[1].title, icon: ScanLine },
  { href: "/about", label: "About the clinic", icon: Info },
];

export function ClinicOverview() {
  return <div className="home-overview relative z-2 isolate grid grid-cols-[minmax(0,1fr)] gap-(--slide-gap) pt-[clamp(18px,2vw,28px)] pb-(--slide-gap)
    [--slide-gap:clamp(14px,1.6vw,22px)] book:min-[900px]:[--slide-gap:0px] [--section-inset:clamp(16px,2.4dvh,32px)] [&>section]:overflow-clip
    book:[&>section]:min-h-[var(--scene-height)] book:min-[900px]:[&>section:not(#care,#veneers)]:h-[var(--scene-height)] book:[&>section]:relative">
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

    <section className={`${sectionBase} relative isolate grid min-h-[68svh] grid-rows-[auto_1fr_auto] overflow-hidden bg-[#0b1f38] p-0 text-white`} aria-labelledby="home-gallery-title">
      <div className="home-gallery-image absolute inset-0 -z-2">
        <div data-room={clinicRooms[0].id} className="photo-lamps relative h-full w-full">
          <Image src={clinicRooms[0].src} alt={clinicRooms[0].alt} fill sizes="100vw" className="object-cover object-center" />
        </div>
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-1 [background:linear-gradient(to_bottom,#07182db8_0%,transparent_34%,transparent_58%,#07182dc9_100%)]" />
      <header className={`${sectionHeading} relative z-1 m-0! px-[5%] pt-[clamp(24px,4dvh,48px)] [--blue:#9ed0ff] [&_h2]:text-white [&_p]:text-white/90 [text-shadow:0_2px_12px_#061426b3]`}>
        <div className={headingLabel}>
          <h2 id="home-gallery-title"><span>Inside Nivora</span></h2>
          <p>Take a look around before you visit.</p>
        </div>
      </header>
      <div aria-hidden="true" />
      <div className="relative z-1 px-[4%] pb-[clamp(18px,3.2dvh,36px)]">
        <nav className="home-gallery-links mx-auto grid w-fit max-w-full grid-cols-2 gap-1.5 rounded-[22px] border border-white/30 bg-[#0d2749]/65 p-1.5 text-sm text-white shadow-[0_14px_34px_-10px_#04122699] backdrop-blur-xl
          sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:rounded-full sm:p-2"
          aria-label="Explore the clinic">
          {galleryActions.map(({ href, label, icon: Icon }, index) => <Link key={href} href={href}
            className={`flex min-h-11 items-center justify-center gap-2 rounded-full px-3.5 py-2 leading-tight whitespace-nowrap motion-safe:transition-colors
              ${index ? "text-white/90 hover:bg-white/15 hover:text-white" : "bg-white font-semibold text-[#0e294b] hover:bg-[#e5f2ff]"}`}>
            <Icon size={16} aria-hidden="true" className="shrink-0" />
            <span>{label}</span>
            {index === 0 && <ArrowRight size={15} aria-hidden="true" className="shrink-0" />}
          </Link>)}
        </nav>
      </div>
    </section>

    <section className={`${sectionBase} home-implant grid items-center bg-(--section-base) py-6`} aria-labelledby="implant-title">
      <ImplantExplorer />
    </section>

    <section id="dentures" className={`${sectionBase} book:grid book:content-center book:justify-items-center text-center py-[clamp(28px,4.2dvh,56px)] px-[6%] bg-(--section-base)`} aria-labelledby="dentures-title">
      <header className={sectionHeading}>
        <div className={headingLabel}>
          <h2 id="dentures-title">Full and partial dentures</h2>
          <p>Compare the two options or ask about the fit of your current dentures.</p>
        </div>
      </header>
      <div className="denture-comparison grid grid-cols-[1fr_minmax(230px,38%)_1fr] max-w-310 gap-[4%] items-center mt-1 mb-7
        mx-auto
        [&>div:first-child]:text-right [&>div:last-child]:text-left [&_h3]:text-(--blue) [&_p]:mt-2.5
        [&_p]:text-pretty max-[681px]:grid-cols-[1fr] max-[681px]:gap-4 max-[681px]:max-w-[410px]
        max-[681px]:[&>div:nth-child(2)]:row-start-1 max-[681px]:[&>div:nth-child(2)]:my-1 max-[681px]:[&>div:nth-child(2)]:justify-self-center
        max-[681px]:[&>div:first-child]:text-center max-[681px]:[&>div:last-child]:text-center
        max-[681px]:[&_p]:mt-2 max-[681px]:[&_p]:text-balance">
        <div className="rounded-[22px] border border-(--rule) bg-(--surface) p-5 shadow-(--shadow-soft) sm:p-6">
          <h3>Full dentures</h3>
          <p>Replace all the teeth in the upper jaw, lower jaw or both.</p>
        </div>
        <DentureShowcase />
        <div className="rounded-[22px] border border-(--rule) bg-(--surface) p-5 shadow-(--shadow-soft) sm:p-6">
          <h3>Partial dentures</h3>
          <p>Fill gaps where some teeth are missing, alongside your natural teeth.</p>
        </div>
      </div>
      <Link className={interiorLink} href="/services#dentures">Explore denture options <ArrowRight size={17} aria-hidden="true" /></Link>
    </section>

    <section id="veneers" className={`${sectionBase} relative isolate grid content-center overflow-clip bg-(--section-base) px-[5%] py-[clamp(20px,3.2dvh,44px)]`}
      aria-labelledby="home-veneers-title">
      <header className={sectionHeading}>
        <div className={headingLabel}>
          <h2 id="home-veneers-title"><span>Veneers &amp; composite bonding</span></h2>
          <p>Thinking about a change to your smile? Bring your questions and explore both options with a dentist.</p>
        </div>
      </header>
      <div className="mx-auto grid w-full max-w-280 min-w-0 items-center gap-3 sm:gap-5 md:grid-cols-[1.1fr_1fr] lg:gap-10">
        <VeneersCompare />
        <div className="grid min-w-0 gap-2.5 sm:gap-3">
          <div className="surface-card p-3.5 sm:p-5">
            <h3 className="text-(--blue)">Porcelain veneers</h3>
            <p className="mt-1 sm:mt-2">Ask what the process involves and how you’d choose the shape and shade.</p>
          </div>
          <div className="surface-card p-3.5 sm:p-5">
            <h3 className="text-(--blue)">Composite bonding</h3>
            <p className="mt-1 sm:mt-2">Show your dentist which details you’d like to change and discuss what’s possible.</p>
          </div>
          <Link className="action-primary mt-1 justify-self-center sm:mt-2 md:justify-self-start" href="/book?service=veneers">
            Plan a demo consultation <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>

    <section id="kids" className={`${sectionBase} home-kids relative isolate grid content-center items-center justify-center gap-3
      bg-(--section-base) px-[5%] py-4 max-[359px]:py-2 md:grid-cols-[minmax(0,410px)_minmax(0,530px)] md:gap-x-[6vw] md:gap-y-4`}
      aria-labelledby="kids-title">
      <header className={`${sectionHeading} mb-1! max-[359px]:[&&_h2]:text-[23px] md:col-span-full md:row-start-1 md:mb-2!`}>
        <div className={headingLabel}>
          <h2 id="kids-title"><span>Children’s dentistry</span></h2>
          <p>A playful way to help your child feel more at home before their first checkup.</p>
        </div>
      </header>
      <div className="min-w-0 md:col-start-2 md:row-start-2">
        <ChildrenPractice />
      </div>
      <div className="text-center md:col-start-1 md:row-start-2 md:self-center md:rounded-[22px] md:border md:border-(--rule)
        md:bg-(--surface) md:p-5 md:text-left md:shadow-(--shadow-soft)">
        <p className="mx-auto mb-2 max-w-[42ch] text-pretty text-sm md:mx-0 md:mb-4 md:text-base">
          Ask us about baby teeth, brushing routines, or how we introduce the chair and mirror at a first checkup.
        </p>
        <dl className="mx-auto mb-2 grid max-w-100 grid-cols-2 gap-2.5 border-t border-(--rule) pt-2.5 text-left md:mx-0 md:mb-3 md:gap-4 md:pt-3">
          <div>
            <dt className="flex items-center gap-1.5 text-sm font-semibold text-(--blue)"><ClipboardList size={15} aria-hidden="true" className="shrink-0" /> Before the visit</dt>
            <dd className="mt-0.5 text-xs leading-snug text-(--muted) md:text-sm">Play dentist with a favorite toy. Count its teeth, then swap roles.</dd>
          </div>
          <div>
            <dt className="flex items-center gap-1.5 text-sm font-semibold text-(--blue)"><MessagesSquare size={15} aria-hidden="true" className="shrink-0" /> At the clinic</dt>
            <dd className="mt-0.5 text-xs leading-snug text-(--muted) md:text-sm">Tell the team what helps and agree on a signal if your child wants a pause.</dd>
          </div>
        </dl>
        <Link className={interiorLink} href="/book?service=kids">Book a child’s checkup <ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
    </section>

    <section id="consultation" className={`${sectionBase} home-consultation grid content-center grid-cols-[minmax(0,490px)_minmax(0,680px)] gap-[4vw] items-center justify-center
      bg-(--section-base) [--ink:var(--section-ink)]
      py-[clamp(16px,2.5dvh,32px)] px-[6%] [&_.home-plan-link]:[background:light-dark(var(--home-navy),#285782)]
      [&_.home-plan-link]:text-white [&_.home-plan-link:hover]:bg-[#1a4978]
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

    <section className={`${sectionBase} home-visit book:grid book:content-center bg-(--section-base) text-(--section-ink)
      [--muted:var(--section-muted)] text-center
      py-[clamp(20px,3.2dvh,48px)] max-[721px]:py-6 px-[5%]`} aria-labelledby="home-visit-title">
      <header className={sectionHeading}>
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
          [&_li:not(:last-child)::after]:[border-top:2px_dashed_light-dark(#b0c7de,#3d5c7c)] max-[721px]:grid-cols-[1fr]
          max-[721px]:gap-7 max-[721px]:max-w-110 max-[721px]:text-left max-[721px]:[&_li]:grid
          max-[721px]:[&_li]:grid-cols-[52px_1fr] max-[721px]:[&_li]:gap-4.5 max-[721px]:[&_li]:p-0
          max-[721px]:[&_li:not(:last-child)::after]:inset-[64px_auto_-16px_25px]
          max-[721px]:[&_li:not(:last-child)::after]:w-0 max-[721px]:[&_li:not(:last-child)::after]:[border-top:0]
          max-[721px]:[&_li:not(:last-child)::after]:[border-left:2px_dashed_light-dark(#b0c7de,#3d5c7c)]">
          {visitSteps.map(({ title, description, icon: Icon, href, action }, index) => <li key={title}>
            <span className="visit-icon grid place-items-center w-16 h-16 mt-0 mb-5 mx-auto rounded-full bg-(--home-navy) text-white
              shadow-[0_0_0_7px_light-dark(#e3effb,#223e5e),0_10px_20px_-8px_#0e294b66] max-[721px]:w-13 max-[721px]:h-13 max-[721px]:m-0" aria-hidden="true"><Icon size={25} /></span>
            <div>
              <span className="inline-block mb-2 rounded-full bg-(--surface-tint) px-2.5 py-0.5 text-[11.5px] font-bold text-(--blue) uppercase tracking-[.12em]">Step {String(index + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <Link href={href} className="mt-3 hidden min-h-11 items-center gap-1.5 font-semibold text-(--blue) hover:underline md:inline-flex">
                {action} <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </li>)}
        </ol>
      </VisitJourney>
      <nav aria-label="First visit resources" className="mx-auto mt-[clamp(18px,2.8dvh,32px)] flex flex-wrap justify-center gap-x-8 gap-y-3 border-t border-(--rule) pt-4">
        <Link href="/first-visit" className={interiorLink}>Read the first visit guide <ArrowRight size={16} aria-hidden="true" /></Link>
      </nav>
    </section>

    <section className={`${sectionBase} home-faq book:content-center [--muted:var(--section-muted)] [--rule:light-dark(#d1e0ef,#2d4763)]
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
        [&_.home-contact-link]:[background:light-dark(var(--home-navy),#285782)] [&_.home-contact-link]:text-white
        [&_.home-contact-link]:rounded-full [&_.home-contact-link]:px-6
        [&_.home-contact-link:hover]:bg-[#1a4978] max-[761px]:mb-7">
        <DentalScanner />
        <Link className={contactLink} href="/contact">Contact us <ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
      <div className="home-faq-list grid gap-2.5">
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
      </div>
    </section>

  </div>;
}
