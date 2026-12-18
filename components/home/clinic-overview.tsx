import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, ClipboardList, Images, Info, MapPin, MessagesSquare, Plus, ScanLine, Stethoscope } from "lucide-react";
import { clinicRooms } from "../clinic/gallery";
import { DentistSlider } from "./dentist-slider";
import { DentalScanner } from "./dental-scanner";
import { RunningTooth } from "./running-tooth";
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
  return <div className="home-overview">
    <section id="care" className="home-section home-services" aria-labelledby="home-services-title">
      <ServiceExplorer />
    </section>

    <section className="home-section home-doctors" aria-labelledby="home-doctors-title">
      <header className="home-section-heading">
        <div className="home-heading-label">
          <h2 id="home-doctors-title"><span>Meet our dentists</span></h2>
          <p>Get to know each dentist and their approach to care.</p>
        </div>
      </header>
      <div className="dentist-stage">
        <DentistSlider />
      </div>
    </section>

    <section className="home-section home-gallery" aria-labelledby="home-gallery-title">
      <nav className="home-gallery-links" aria-label="Explore the clinic">
        {galleryActions.map(({ href, label, icon: Icon }) => <Link key={href} href={href}>
          <Icon size={19} aria-hidden="true" />
          <span>{label}</span>
        </Link>)}
      </nav>
      <div className="home-gallery-frame">
        <header className="home-section-heading">
          <div className="home-heading-label">
            <h2 id="home-gallery-title"><span>Inside Nivora</span></h2>
            <p>Explore the treatment and imaging rooms in our gallery.</p>
          </div>
        </header>
        <figure className="home-gallery-image">
          <Image src={clinicRooms[0].src} alt={clinicRooms[0].alt} fill sizes="100vw" />
        </figure>
      </div>
    </section>

    <section className="home-section home-implant" aria-labelledby="implant-title">
      <Image src="/images/clinic/implant-cutout.png" width={1254} height={1254} sizes="(max-width: 680px) 240px, 320px" alt="Dental implant with a ceramic crown" />
      <div>
        <h2 id="implant-title">Considering dental implants?</h2>
        <p>Talk with a dentist about replacing a missing tooth, what the process involves, and how to plan for the cost.</p>
        <Link className="interior-link" href="/services#implants">Explore dental implants <ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
    </section>

    <section id="dentures" className="home-section home-dentures" aria-labelledby="dentures-title">
      <header className="home-section-heading">
        <div className="home-heading-label">
          <h2 id="dentures-title">Full and partial dentures</h2>
        </div>
      </header>
      <div className="denture-comparison">
        <div>
          <h3>Full dentures</h3>
          <p>Replace all the teeth in the upper jaw, lower jaw or both.</p>
        </div>
        <Image src="/images/clinic/dentures.png" width={1536} height={1024} sizes="(max-width: 680px) 230px, 320px" alt="Upper and lower full dentures" />
        <div>
          <h3>Partial dentures</h3>
          <p>Fill gaps where some teeth are missing, alongside your natural teeth.</p>
        </div>
      </div>
      <Link className="interior-link" href="/services#dentures">Explore denture options <ArrowRight size={17} aria-hidden="true" /></Link>
    </section>

    <section id="kids" className="home-section home-kids" aria-labelledby="kids-title">
      <div>
        <h2 id="kids-title">Children’s dentistry</h2>
        <p>First visit? We start by showing your child the little mirror and counting their teeth together. You can stay close, ask questions and pick up brushing tips for home.</p>
        <Link className="interior-link" href="/book?service=kids">Book a child’s checkup <ArrowRight size={17} aria-hidden="true" /></Link>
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
            <g className="kids-tooth">
              <g transform={`scale(${scale})`}>
                <use href="#tooth-body"/>
                <use className="kids-smile" href="#tooth-smile"/>
                <use className="kids-laugh" href="#tooth-laugh"/>
              </g>
            </g>
          </g>
        )}
        <path fill="#f3b84e" d="M245 12q2 22 22 24-20 2-22 24-2-22-22-24 20-2 22-24M43 120l5 13 13 5-13 5-5 13-5-13-13-5 13-5Z"/>
        <path fill="#49b4b1" d="M294 70q12-20 23-5 8 11-23 32-31-21-23-32 11-15 23 5"/>
      </svg>
    </section>

    <section id="consultation" className="home-section home-consultation" aria-labelledby="consultation-title">
      <div className="consultation-copy">
        <h2 id="consultation-title">Your first consultation</h2>
        <figure>
          <blockquote>“Before we look at your teeth, we want to hear what brought you in.”</blockquote>
          <figcaption>Nivora Dental Team</figcaption>
        </figure>
        <Link className="home-plan-link" href="/book">
          Book your first visit <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
      <div className="dental-display">
        <svg className="unit-arm" viewBox="0 0 640 420" aria-hidden="true">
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
              <circle r="6" fill="#5283ac"/>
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
        <div className="consultation-monitor">
          <div className="consultation-scan">
            <Image src="/images/clinic/dental-radiograph.png" fill sizes="(max-width: 760px) 76vw, 38vw"
              alt="Panoramic dental X-ray on a chairside monitor" />
          </div>
        </div>
      </div>
    </section>

    <section className="home-section home-visit" aria-labelledby="home-visit-title">
      <header className="home-section-heading">
        <div className="home-heading-label">
          <h2 id="home-visit-title"><span>Getting ready for your first visit</span></h2>
          <p>Decide what you’d like to cover before you arrange an appointment.</p>
        </div>
      </header>
      <VisitJourney>
        <ol className="home-visit-list">
          {visitSteps.map(({ title, description, icon: Icon }, index) => <li key={title}>
            <span className="visit-icon" aria-hidden="true"><Icon size={26} /></span>
            <div>
              <span className="visit-number">Step {String(index + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </li>)}
        </ol>
      </VisitJourney>
    </section>

    <section className="home-section home-faq" aria-labelledby="home-faq-title">
      <header className="home-section-heading">
        <div className="home-heading-label">
          <h2 id="home-faq-title"><span>Common questions</span></h2>
          <p>Find answers about booking, services, and your first visit.</p>
        </div>
      </header>
      <div className="faq-intro">
        <DentalScanner />
        <Link className="home-contact-link" href="/contact">Contact us <ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
      <div className="home-faq-list">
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

    <section className="home-section home-next" aria-labelledby="home-next-title">
      <div className="checkup-panel">
        <header className="home-section-heading">
          <h2 id="home-next-title"><span>Ready for your next checkup?</span></h2>
        </header>
        <RunningTooth />
        <div className="home-links">
          <Link className="home-plan-link" href="/book"><CalendarDays size={19} aria-hidden="true" /> Choose a time <ArrowRight size={17} aria-hidden="true" /></Link>
          <Link className="home-contact-link" href="/contact"><MapPin size={19} aria-hidden="true" /> Contact &amp; location</Link>
        </div>
      </div>
    </section>
  </div>;
}
