import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, ClipboardList, MapPin } from "lucide-react";
import { Interior } from "../../components/layout/interior";
import { interiorLink } from "../../components/ui/classes";

export const metadata: Metadata = {
  title: "Your first visit",
  description: "Get ready for a sample visit, look around Nivora and try the demo booking flow.",
};

const steps = [
  {
    title: "Choose what you’d like to discuss",
    copy: "Think about what brought you in and write down any questions. If you’re still deciding which service to choose, start with general care.",
    href: "/services",
    link: "Browse services",
    icon: ClipboardList,
  },
  {
    title: "Get familiar with the clinic",
    copy: "See the sample opening hours, reception details and clinic address before planning your visit.",
    href: "/contact",
    link: "View hours & location",
    icon: MapPin,
  },
  {
    title: "Review your demo visit",
    copy: "Choose a service, dentist and sample time. You can review, reschedule or cancel the demo in the patient portal from the same tab.",
    href: "/portal",
    link: "View patient portal",
    icon: CalendarDays,
  },
];

export default function FirstVisitPage() {
  return (
    <Interior title="Your first visit" description="Know what to expect and get ready to try a visit with Nivora.">
      <div className="grid items-start gap-6 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <figure className="surface-card overflow-hidden">
          <div data-room="reception" className="photo-lamps relative">
            <Image src="/images/clinic/reception-photoreal.webp" width={1942} height={809}
              sizes="(max-width: 1023px) 92vw, (max-width: 1370px) 47vw, 625px"
              alt="Illustration of the Nivora reception with a blue desk and glass treatment rooms"
              className="block h-auto w-full" />
          </div>
          <figcaption className="px-5 py-2 sm:px-6">
            <Link className={interiorLink} href="/gallery">Explore the clinic <ArrowRight size={16} aria-hidden="true" /></Link>
          </figcaption>
        </figure>
        <div>
          <ol className="surface-card divide-y divide-(--rule) px-5 sm:px-7">
            {steps.map(({ title, copy, href, link, icon: Icon }) => (
              <li key={title} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3 py-5 sm:gap-4">
                <span className="grid size-10 place-items-center rounded-xl bg-(--surface-tint) text-(--blue)">
                  <Icon size={19} aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-heading text-xl leading-tight font-semibold">{title}</h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-(--muted) sm:text-base">{copy}</p>
                  <Link className={`${interiorLink} mt-1`} href={href}>{link} <ArrowRight size={16} aria-hidden="true" /></Link>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 rounded-[var(--card-radius)] bg-(--surface-tint) p-4">
            <p className="text-sm text-(--muted)">The demo doesn’t reserve a real appointment.</p>
            <Link href="/book" className="action-primary">Book a demo visit <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
    </Interior>
  );
}
