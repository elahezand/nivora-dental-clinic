import { ImplantExplorer } from "./implant-explorer";
import { contactLink, headingLabel, interiorLink, planLink, sectionBase, sectionHeading } from "../ui/classes";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ClipboardList, Images, Info, MapPin, MessagesSquare, Plus, ScanLine, Stethoscope } from "lucide-react";
import { clinicRooms } from "../clinic/gallery";
import { DentistSlider } from "./dentist-slider";
import { DentalScanner } from "./dental-scanner";
import { ServiceExplorer } from "./service-explorer";
import { VisitJourney } from "./visit-journey";

const visitSteps = [
  { title: "Choose a reason for your visit", description: "Start with a service that matches what you’d like to discuss, from a routine checkup to cosmetic care.", icon: ClipboardList },
  { title: "Prepare your questions", description: "Note what brought you in and what you’d like to understand about next steps, timing, or costs.", icon: MessagesSquare },
  { title: "Check clinic details", description: "Visit the contact page for updates on the clinic’s location, opening hours, and reception details.", icon: MapPin },
];

const galleryActions = [
  { href: "/gallery", label: "View gallery", icon: Images },
  { href: `/gallery#${clinicRooms[0].id}`, label: clinicRooms[0].title, icon: Stethoscope },
  { href: `/gallery#${clinicRooms[1].id}`, label: clinicRooms[1].title, icon: ScanLine },
  { href: "/about", label: "About the clinic", icon: Info },
];

export function ClinicOverview() {
  return <div className="home-overview relative z-2 book:[&>section]:min-h-[var(--scene-height)] book:[&>section]:relative [--section-inset:clamp(18px,2.1vw,34px)] isolate">
    <section id="care" className={`${sectionBase} book:min-h-[var(--scene-height)] book:grid book:items-center relative py-[clamp(36px,4.3vw,64px)] px-[max(2%,calc((100%_-_1440px)_/_2))]
      bg-(--section-tint) text-(--section-ink) [--muted:var(--section-muted)]`} aria-labelledby="home-services-title">
      <ServiceExplorer />
    </section>

    <section className={`${sectionBase} home-doctors
      [background:linear-gradient(light-dark(white,#14263d),light-dark(white,#0b1d33))]
      [&_.home-section-heading]:m-0 [&_.home-section-heading]:pb-[clamp(30px,3vw,44px)]
      [&_.home-section-heading]:px-[5%]`} aria-labelledby="home-doctors-title">
      <div className="doctor-stage py-[var(--section-inset)] book:min-h-[var(--scene-height)] book:flex book:flex-col book:justify-center">
        <header className={sectionHeading}>
          <div className={headingLabel}>
            <h2 id="home-doctors-title"><span>Meet our dentists</span></h2>
            <p>Get to know each dentist and their approach to care.</p>
          </div>
        </header>
        <div className="py-0 px-[4%] text-(--ink)">
          <DentistSlider />
        </div>
      </div>
    </section>

    <section className={`${sectionBase} book:grid book:grid-rows-[1fr_auto] [&_.home-section-heading]:[--blue:#c4e6ff] [&_.home-section-heading]:[grid-area:1_/_1]
      [&_.home-section-heading]:place-self-center [&_.home-section-heading]:relative
      [&_.home-section-heading]:z-2 [&_.home-section-heading]:max-w-[92%] [&_.home-section-heading]:m-0
      [&_.home-section-heading]:p-[clamp(14px,2.7vw,36px)]
      [&_.home-section-heading]:[text-shadow:0_2px_8px_#061426] [&_.home-section-heading_h2]:text-white
      [&_.home-heading-label_p]:text-white bg-[#102842]`} aria-labelledby="home-gallery-title">
      <div className="grid grid-cols-[minmax(0,1fr)] bg-(--home-navy)">
        <header className={sectionHeading}>
          <div className={headingLabel}>
            <h2 id="home-gallery-title"><span>Inside Nivora</span></h2>
            <p>Explore the treatment and imaging rooms in our gallery.</p>
          </div>
        </header>
        <figure className="home-gallery-image book:aspect-auto book:h-full book:min-h-72 [grid-area:1_/_1] relative aspect-[50_/_21] m-0 overflow-hidden [&_img]:object-cover
          [&_img]:object-[center_38.5%] max-[721px]:w-full max-[721px]:min-w-0 max-[721px]:aspect-[auto]
          max-[721px]:h-[clamp(252px,47vw,338px)] max-[721px]:[&_img]:object-[center_41%] after:z-1
          after:[background:radial-gradient(ellipse_at_center,#071a32c2_5%,#071a328a_55%,#071a3252)]
          after:content-[''] after:absolute after:inset-0 after:pointer-events-none">
          <Image src={clinicRooms[0].src} alt={clinicRooms[0].alt} fill sizes="100vw" />
        </figure>
      </div>
      <nav className="home-gallery-links [&_svg]:text-(--turquoise) grid grid-cols-[repeat(4,minmax(0,auto))] justify-center gap-1.5 p-2
        [border-block:1px_solid_#b3d9ff55] [background:var(--home-blue-gradient)]
        [&_a]:flex [&_a]:items-center [&_a]:justify-center [&_a]:gap-2
        [&_a]:py-2 [&_a]:px-3.5 [&_a]:min-h-11 [&_a]:rounded-xl [&_a]:text-[14px] [&_a]:font-[550]
        [&_a]:text-white [&_a:hover]:bg-white/10 [&_a:first-child]:bg-[#ffffff1a]
        [&_a:first-child]:font-[650] [&_a:focus-visible]:[outline-color:#b7dcff] [&_svg]:shrink-0
        max-[761px]:grid-cols-2 max-[761px]:justify-stretch max-[441px]:[&_a]:px-[3px]
        max-[441px]:[&_a]:text-[13px] max-[441px]:[&_a]:gap-[5px]" aria-label="Explore the clinic">
        {galleryActions.map(({ href, label, icon: Icon }) => <Link key={href} href={href}>
          <Icon size={19} aria-hidden="true" />
          <span>{label}</span>
        </Link>)}
      </nav>
    </section>

    <section className={`${sectionBase} home-implant grid items-center bg-(--section-tint) py-6`} aria-labelledby="implant-title">
      <ImplantExplorer />
    </section>

    <section id="dentures" className={`${sectionBase} book:grid book:content-center book:justify-items-center text-center py-[clamp(48px,5.2vw,80px)] px-[6%] [background:light-dark(#f6faff,#102137)]`} aria-labelledby="dentures-title">
      <header className={sectionHeading}>
        <div className={headingLabel}>
          <h2 id="dentures-title">Full and partial dentures</h2>
          <p>Compare the two options or ask about the fit of your current dentures.</p>
        </div>
      </header>
      <div className="denture-comparison grid grid-cols-[1fr_minmax(230px,38%)_1fr] max-w-310 gap-[4%] items-center mt-0 mb-7.5
        mx-auto [&_img]:w-full [&_img]:h-auto [&_img]:[filter:drop-shadow(0_14px_12px_#0b24451f)]
        [&_div:first-child]:text-right [&_div:last-child]:text-left [&_h3]:text-(--blue) [&_p]:mt-2.5
        [&_p]:text-pretty max-[681px]:grid-cols-[1fr] max-[681px]:gap-5 max-[681px]:max-w-97.5
        max-[681px]:[&_img]:row-start-1 max-[681px]:[&_img]:max-w-57.5 max-[681px]:[&_img]:justify-self-center
        max-[681px]:[&_div:first-child]:text-center max-[681px]:[&_div:last-child]:text-center
        max-[681px]:[&_div:last-child]:[border-top:1px_solid_var(--rule)] max-[681px]:[&_div:last-child]:pt-5
        max-[681px]:[&_p]:mt-[5px] max-[681px]:[&_p]:text-balance">
        <div>
          <h3>Full dentures</h3>
          <p>Replace all the teeth in the upper jaw, lower jaw or both.</p>
        </div>
        <Image src="/images/clinic/dentures.webp" width={1536} height={1024} sizes="(max-width: 680px) 230px, (max-width: 1240px) 38vw, 472px" alt="Upper and lower full dentures" />
        <div>
          <h3>Partial dentures</h3>
          <p>Fill gaps where some teeth are missing, alongside your natural teeth.</p>
        </div>
      </div>
      <Link className={interiorLink} href="/services#dentures">Explore denture options <ArrowRight size={17} aria-hidden="true" /></Link>
    </section>

    <section id="kids" className={`${sectionBase} home-kids grid content-center grid-cols-[minmax(0,520px)_minmax(260px,420px)] justify-center items-center gap-[5vw]
      py-[clamp(48px,5.6vw,90px)] px-[5%] [background:light-dark(#e2f5f6,#102842)] [&_p]:mt-4 [&_p]:mb-5.5
      [&_p]:mx-0 [&_p]:text-[length:clamp(16px,1.35vw,19px)] [&_>_svg]:w-full
      [&_svg_>_g_+_g_.kids-tooth]:[--side:-1] max-[701px]:grid-cols-[minmax(0,480px)] max-[701px]:text-center
      max-[701px]:[&_>_svg]:row-start-1 max-[701px]:[&_>_svg]:w-[min(76%,250px)]
      max-[701px]:[&_>_svg]:justify-self-center`} aria-labelledby="kids-title">
      <div>
        <h2 id="kids-title">Children’s dentistry</h2>
        <p>First visit? We start by showing your child the little mirror and counting their teeth together. You can stay close, ask questions and pick up brushing tips for home.</p>
        <div className="mb-6 flex items-start gap-3 border-t border-(--rule) pt-4 text-left">
          <MessagesSquare className="shrink-0 text-(--blue)" aria-hidden="true" />
          <div><h3>Try a practice visit at home</h3>
            <span className="mt-1 block text-(--muted)">Let your child be the dentist and count a favorite toy’s teeth. Then swap roles.</span>
          </div>
        </div>
        <Link className={interiorLink} href="/book?service=kids">Book a child’s checkup <ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
      <svg viewBox="0 0 360 220" aria-hidden="true">
        <defs>
          <g id="tooth-body" stroke="#204975" strokeWidth="4" strokeLinecap="round">
            <path fill="white" d="M0 -63 C-67 -94 -84 -38 -62 5 S-50 80 -28 80 C-10 80 -18 28 0 28 S10 80 28 80 C50 80 40 48 62 5 S67 -94 0 -63Z"/>
            <path d="M-40 -5h9M31 -5h9" stroke="#ffac94" strokeWidth="8"/>
          </g>
          <path id="tooth-smile" d="M-26 -21v5M26 -21v5M-10 -8Q0 5 10 -8" fill="none" stroke="#204975" strokeWidth="4" strokeLinecap="round"/>
          <g id="tooth-laugh">
            <path d="M-34 -16q8-13 16 0M18 -16q8-13 16 0" fill="none" stroke="#204975" strokeWidth="4" strokeLinecap="round"/>
            <path d="M-16 -8Q0 -5 16 -8C14 19 -14 19 -16 -8" fill="#204975"/>
            <path d="M-10 4Q0 -2 10 4Q0 15 -10 4" fill="#ff9886"/>
          </g>
        </defs>
        <ellipse cx="180" cy="111" rx="149" ry="94" fill="#9ad7ec" opacity=".38"/>
        {[{ x: 113, y: 108, scale: 1 }, { x: 263, y: 137, scale: .67 }].map(({ x, y, scale }) =>
          <g key={x} transform={`translate(${x} ${y})`}>
            <g className="kids-tooth [--side:1] motion-safe:animate-[kids-bump_4.6s_ease-in-out_infinite]">
              <g transform={`scale(${scale})`}>
                <use href="#tooth-body"/>
                <use className="motion-safe:animate-[kids-grin_4.6s_steps(1)_infinite]" href="#tooth-smile"/>
                <use className="opacity-0 motion-safe:animate-[kids-giggle_4.6s_steps(1)_infinite]" href="#tooth-laugh"/>
              </g>
            </g>
          </g>
        )}
        <path fill="#f3b84e" d="M245 12q2 22 22 24-20 2-22 24-2-22-22-24 20-2 22-24M43 120l5 13 13 5-13 5-5 13-5-13-13-5 13-5Z"/>
        <path fill="#49b4b1" d="M294 70q12-20 23-5 8 11-23 32-31-21-23-32 11-15 23 5"/>
      </svg>
    </section>

    <section id="consultation" className={`${sectionBase} home-consultation grid content-center grid-cols-[minmax(0,490px)_minmax(0,680px)] gap-[4vw] items-center justify-center
      bg-(--section-base) [--ink:var(--section-ink)]
      py-6 px-[6%] [&_.home-plan-link]:[background:light-dark(var(--home-navy),#285782)]
      [&_.home-plan-link]:text-white [&_.home-plan-link:hover]:bg-[#315d89]
      motion-safe:[&[data-offscreen]_.consultation-scan::after]:[animation-play-state:paused]
      max-[761px]:grid-cols-[minmax(0,480px)] max-[761px]:gap-0`} aria-labelledby="consultation-title">
      <div className="consultation-copy py-[clamp(44px,5.6vw,88px)] [&_h2]:mb-4.5 [&_h2]:text-(--blue) [&_h2]:text-[13px]
        [&_h2]:tracking-[.13em] [&_h2]:uppercase [&_figcaption]:mt-4.5 [&_figcaption]:mb-6.5 [&_figcaption]:mx-0
        [&_figcaption]:text-(--blue)
        [&_figcaption]:text-[clamp(20px,1.8vw,26px)] [&_figcaption]:leading-tight [&_figcaption]:font-semibold [&_figcaption]:tracking-tight
        [&_figure]:m-0 [&_blockquote]:m-0 [&_blockquote]:[font-family:inherit]
        [&_blockquote]:text-[length:clamp(25px,2.55vw,38px)] [&_blockquote]:font-semibold
        [&_blockquote]:leading-[1.21] [&_blockquote]:tracking-[-.025em] [&_blockquote]:text-balance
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

    <section className={`${sectionBase} home-visit book:grid book:content-center bg-(--section-tint) text-(--section-ink)
      [--muted:var(--section-muted)] text-center
      py-[clamp(40px,6vw,88px)] max-[721px]:py-6 px-[5%]`} aria-labelledby="home-visit-title">
      <header className={sectionHeading}>
        <div className={headingLabel}>
          <h2 id="home-visit-title"><span>Getting ready for your first visit</span></h2>
          <p>Decide what you’d like to cover before you arrange an appointment.</p>
        </div>
      </header>
      <VisitJourney>
        <ol className="[&&_p]:text-[15px] [&&_p]:mt-[7px] grid grid-cols-3 max-w-285 mt-[clamp(28px,3vw,42px)] mb-0 mx-auto
          [&_li]:relative [&_li]:px-[6%] [&_li:not(:last-child)::after]:content-['']
          [&_li:not(:last-child)::after]:absolute [&_li:not(:last-child)::after]:top-8
          [&_li:not(:last-child)::after]:left-[calc(50%_+_46px)]
          [&_li:not(:last-child)::after]:w-[calc(100%_-_92px)]
          [&_li:not(:last-child)::after]:[border-top:2px_dashed_#91afca] max-[721px]:grid-cols-[1fr]
          max-[721px]:gap-7 max-[721px]:max-w-110 max-[721px]:text-left max-[721px]:[&_li]:grid
          max-[721px]:[&_li]:grid-cols-[52px_1fr] max-[721px]:[&_li]:gap-4.5 max-[721px]:[&_li]:p-0
          max-[721px]:[&_li:not(:last-child)::after]:inset-[64px_auto_-16px_25px]
          max-[721px]:[&_li:not(:last-child)::after]:w-0 max-[721px]:[&_li:not(:last-child)::after]:[border-top:0]
          max-[721px]:[&_li:not(:last-child)::after]:[border-left:2px_dashed_#91afca]">
          {visitSteps.map(({ title, description, icon: Icon }, index) => <li key={title}>
            <span className="visit-icon grid place-items-center w-16 h-16 mt-0 mb-4.5 mx-auto rounded-full bg-(--home-navy) text-white
              shadow-[0_0_0_6px_light-dark(#d5e8fb,#284567)] max-[721px]:w-13 max-[721px]:h-13 max-[721px]:m-0" aria-hidden="true"><Icon size={26} /></span>
            <div>
              <span className="block mb-1.5 text-[13px] font-bold text-(--blue) uppercase tracking-[.1em]">Step {String(index + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </li>)}
        </ol>
      </VisitJourney>
      <nav aria-label="First visit resources" className="mx-auto mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 border-t border-(--rule) pt-5">
        <Link href="/services" className={interiorLink}>Browse services <ArrowRight size={16} /></Link>
        <Link href="/contact" className={interiorLink}>Hours &amp; directions <MapPin size={16} /></Link>
      </nav>
    </section>

    <section className={`${sectionBase} home-faq book:content-center [--muted:var(--section-muted)] [--rule:light-dark(#bdd5ea,#314a66)]
      text-(--section-ink) bg-(--section-base)
        py-[clamp(32px,4vw,64px)] book:py-[clamp(16px,3dvh,36px)] px-[5%] grid
      grid-cols-[minmax(0,440px)_minmax(0,670px)] justify-center items-center gap-x-[clamp(28px,5vw,80px)]
      [&_.home-section-heading]:col-span-full [&_details]:[border-bottom:1px_solid_var(--rule)] [&_summary]:flex
      [&_summary]:justify-between [&_summary]:items-center [&_summary]:gap-3.5 [&_summary]:min-h-19
      [&_summary]:py-4 [&_summary]:cursor-pointer [&_summary]:[list-style:none] [&_summary]:font-[650]
      [&_summary:hover]:text-(--blue) motion-safe:[&_summary]:transition-[color,padding]
      motion-safe:[&_summary:hover]:pl-2 motion-safe:[&_summary]:duration-300 [&_summary::-webkit-details-marker]:hidden
      [&_summary_svg]:[box-sizing:content-box] [&_summary_svg]:p-[7px] [&_summary_svg]:rounded-full
      [&_summary_svg]:text-(--blue) [&_summary_svg]:bg-(--section-base)
      [&_summary_svg]:shrink-0 [&_details[open]_summary_svg]:[rotate:45deg]
      [&_details[open]_summary_svg]:bg-(--home-navy) [&_details[open]_summary_svg]:text-white
      [&_details_p]:max-w-[62ch] [&_details_p]:pt-0 [&_details_p]:pb-5 [&_details_p]:pl-0 [&_details_p]:pr-8
      [&_details_a]:text-(--blue) [&_details_a]:underline
      motion-safe:[&_summary_svg]:[transition:rotate_.22s,background-color_.22s,color_.22s]
      motion-safe:[&_details[open]_p]:animate-[faq-reveal_.24s_ease-out] max-[761px]:grid-cols-[minmax(0,560px)]
      max-[761px]:[&_summary]:min-h-16`} aria-labelledby="home-faq-title">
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
        [&_.home-contact-link]:rounded-full [&_.home-contact-link]:px-5.5
        [&_.home-contact-link:hover]:bg-[#315d89] max-[761px]:mb-7">
        <DentalScanner />
        <Link className={contactLink} href="/contact">Contact us <ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
      <div className="home-faq-list [border-top:1px_solid_var(--rule)]">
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
