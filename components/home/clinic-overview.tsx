import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, ClipboardList, Images, Info, MapPin, MessagesSquare, Plus, ScanLine, Stethoscope } from "lucide-react";
import { clinicRooms } from "../clinic/gallery";
import { services } from "../clinic/services";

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
    <section className="home-section" aria-labelledby="home-services-title">
      <header className="home-section-heading">
        <div className="home-heading-label">
          <h2 id="home-services-title"><span>Find the dental care you need</span></h2>
          <p>Explore what you can discuss at a Nivora visit.</p>
        </div>
        <Link className="interior-link" href="/services">All dental services <ArrowRight size={17} /></Link>
      </header>
      <ul className="home-service-grid">
        {services.map(({ id, name, icon: Icon, description }) => <li key={id}>
          <Link className="home-service-card" href={`/services#${id}`}>
            <span className="home-service-icon"><Icon size={28} /></span>
            <h3>{name}</h3>
            <p>{description}</p>
            <ArrowRight className="home-service-arrow" size={18} aria-hidden="true" />
          </Link>
        </li>)}
      </ul>
    </section>

    <section className="home-section home-gallery" aria-labelledby="home-gallery-title">
      <header className="home-section-heading">
        <div className="home-heading-label">
          <h2 id="home-gallery-title"><span>Inside Nivora</span></h2>
          <p>Explore concept views of the reception, treatment room, and dental imaging suite.</p>
        </div>
      </header>
      <div className="home-gallery-frame">
        <figure className="home-gallery-image">
          <Image src="/images/clinic/imaging-room-panorama.png" alt="Blue watercolor illustration of a panoramic dental X-ray machine beside a screen showing teeth and jawbones" fill sizes="100vw" />
        </figure>
        <nav className="home-gallery-links" aria-label="Explore the clinic">
          {galleryActions.map(({ href, label, icon: Icon }) => <Link key={href} href={href}>
            <Icon size={19} aria-hidden="true" />
            <span>{label}</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>)}
        </nav>
      </div>
    </section>

    <section className="home-section home-visit" aria-labelledby="home-visit-title">
      <header className="home-section-heading">
        <div className="home-heading-label">
          <h2 id="home-visit-title"><span>Getting ready for your first visit</span></h2>
          <p>Decide what you’d like to cover before you arrange an appointment.</p>
        </div>
        <Link className="interior-link" href="/book">Open the visit planner <ArrowRight size={17} /></Link>
      </header>
      <ul className="home-visit-list">
        {visitSteps.map(({ title, description, icon: Icon }) => <li key={title}>
          <Icon size={26} aria-hidden="true" />
          <h3>{title}</h3>
          <p>{description}</p>
        </li>)}
      </ul>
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

    <section className="home-section home-faq" aria-labelledby="home-faq-title">
      <header className="home-section-heading">
        <h2 id="home-faq-title"><span>Common questions</span></h2>
      </header>
      <div className="home-faq-list">
        <details>
          <summary>Can I book online? <Plus size={18} aria-hidden="true" /></summary>
          <p>Online booking is currently unavailable. The <Link href="/book">visit planner</Link> helps you select the care you’d like to discuss.</p>
        </details>
        <details>
          <summary>Where should I start if I’m unsure which service I need? <Plus size={18} aria-hidden="true" /></summary>
          <p>Read the <Link href="/services">service descriptions</Link> and use them to prepare questions for your visit.</p>
        </details>
        <details>
          <summary>Where can I find the clinic’s address and hours? <Plus size={18} aria-hidden="true" /></summary>
          <p>The <Link href="/contact">contact and location page</Link> is where those details will be published once confirmed.</p>
        </details>
        <details>
          <summary>Can I access appointments or records online? <Plus size={18} aria-hidden="true" /></summary>
          <p>Online appointment history and records are currently unavailable. Check the <Link href="/portal">patient portal</Link> for its status.</p>
        </details>
      </div>
    </section>
  </div>;
}
