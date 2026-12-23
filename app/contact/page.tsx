import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowRight, Clock, MapPin, Phone } from "lucide-react";
import { Interior } from "../../components/layout/interior";

export const metadata: Metadata = { title: "Contact & Location" };

export default function ContactPage() {
  return <Interior title="Contact & location" description="This demo uses a fictional address, schedule and reception details.">
    <div className="grid items-stretch gap-6 lg:grid-cols-[1.2fr_1fr]">
      <div className="relative min-h-56 max-lg:aspect-[2.2] max-lg:order-last surface-card overflow-hidden [container-type:size]">
        <div data-room="reception" className="photo-lamps absolute top-1/2 left-0 w-[max(100cqw,240.05cqh)] -translate-y-1/2 aspect-[1942/809]">
          <Image src="/images/clinic/reception-photoreal.webp" alt="The clinic reception desk" fill sizes="(min-width: 1024px) 50vw, 92vw" />
        </div>
      </div>
      <div className="surface-card grid divide-y divide-(--rule) px-6 sm:px-7">
        <article className="grid grid-cols-[auto_1fr] gap-x-4 py-6">
          <span className="row-span-2 grid size-11 place-items-center rounded-2xl bg-(--surface-tint) text-(--blue)"><MapPin size={20} aria-hidden="true" /></span>
          <h2 className="text-lg font-semibold">Clinic address</h2>
          <p className="mt-1.5 leading-relaxed text-(--muted)">24 Nivora Crescent, Suite 300<br />Brookhaven, NY</p>
        </article>
        <article className="grid grid-cols-[auto_1fr] gap-x-4 py-6">
          <span className="row-span-2 grid size-11 place-items-center rounded-2xl bg-(--surface-tint) text-(--blue)"><Clock size={20} aria-hidden="true" /></span>
          <h2 className="text-lg font-semibold">Opening hours</h2>
          <p className="mt-1.5 leading-relaxed text-(--muted)">Monday to Friday · 9 am – 5 pm<br />Closed on weekends</p>
        </article>
        <article className="grid grid-cols-[auto_1fr] gap-x-4 py-6">
          <span className="row-span-2 grid size-11 place-items-center rounded-2xl bg-(--surface-tint) text-(--blue)"><Phone size={20} aria-hidden="true" /></span>
          <h2 className="text-lg font-semibold">Reception</h2>
          <p className="mt-1.5 leading-relaxed text-(--muted)">+1 (212) 555-0146<br />hello@nivora.example</p>
        </article>
        <div className="flex flex-wrap items-center gap-3 py-5">
          <Link className="action-primary" href="/book">Book a demo visit</Link>
          <Link href="/gallery" className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 font-semibold text-(--blue) hover:bg-(--control-surface) motion-safe:transition-colors">See the clinic <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </div>
    </div>
  </Interior>;
}
