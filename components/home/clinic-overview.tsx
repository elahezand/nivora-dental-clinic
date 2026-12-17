import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, ClipboardList, Images, Info, MapPin, MessagesSquare, Plus, ScanLine, Stethoscope } from "lucide-react";
import { clinicRooms } from "../clinic/gallery";
import { DentistSlider } from "./dentist-slider";
import { DentalScanner } from "./dental-scanner";
import { ServiceExplorer } from "./service-explorer";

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
        <Link className="interior-link" href="/book?service=implants">Plan an implant consultation <ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
    </section>

    <section className="home-section home-doctors" aria-labelledby="home-doctors-title">
      <header className="home-section-heading">
        <div className="home-heading-label">
          <h2 id="home-doctors-title"><span>Meet our dentists</span></h2>
          <p>Get to know each dentist and their approach to care.</p>
        </div>
      </header>
      <DentistSlider />
    </section>

    <section className="home-section home-visit" aria-labelledby="home-visit-title">
      <header className="home-section-heading">
        <div className="home-heading-label">
          <h2 id="home-visit-title"><span>Getting ready for your first visit</span></h2>
          <p>Decide what you’d like to cover before you arrange an appointment.</p>
        </div>
      </header>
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
      <Link className="home-plan-link" href="/book">Plan your visit <ArrowRight size={18} aria-hidden="true" /></Link>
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
      <header className="home-section-heading">
        <h2 id="home-next-title"><span>Plan your next dental visit</span></h2>
      </header>
      <div className="home-links">
        <Link className="home-plan-link" href="/book"><CalendarDays size={19} aria-hidden="true" /> Plan a visit <ArrowRight size={17} aria-hidden="true" /></Link>
        <Link className="home-contact-link" href="/contact"><MapPin size={19} aria-hidden="true" /> Contact &amp; location</Link>
      </div>
    </section>
  </div>;
}
