import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { Clock, MapPin, Phone } from "lucide-react";
import { Interior } from "../../components/layout/interior";

export const metadata: Metadata = { title: "Contact & Location" };

export default function ContactPage() {
  return <Interior title="Contact & location" description="This demo uses a fictional address, schedule and reception details.">
    <div className="grid items-stretch gap-6 lg:grid-cols-[1.2fr_1fr]">
      <div className="relative min-h-48 max-lg:aspect-[2.4] max-lg:order-last overflow-hidden rounded-3xl">
        <Image src="/images/clinic/reception-photoreal.webp" alt="The clinic reception desk" fill sizes="(min-width: 1024px) 50vw, 92vw" className="object-cover object-left" />
      </div>
      <div className="grid divide-y divide-(--rule) [&_article]:grid [&_article]:grid-cols-[auto_1fr] [&_article]:gap-x-5 [&_article]:py-6
        [&_svg]:row-span-2 [&_svg]:mt-1 [&_svg]:text-(--blue) [&_h2]:text-xl [&_h2]:font-semibold [&_p]:mt-2 [&_p]:text-(--muted)">
        <article><MapPin aria-hidden="true" /><h2>Clinic address</h2><p>24 Nivora Crescent, Suite 300<br />Brookhaven, NY</p></article>
        <article><Clock aria-hidden="true" /><h2>Opening hours</h2><p>Monday to Friday · 9 am – 5 pm<br />Closed on weekends</p></article>
        <article><Phone aria-hidden="true" /><h2>Reception</h2><p>+1 (212) 555-0146<br />hello@nivora.example</p></article>
        <div className="flex flex-wrap gap-4 pt-5">
          <Link className="rounded-xl bg-(--primary-action) px-5 py-3 font-semibold text-white hover:bg-(--home-navy)" href="/book">Book a demo visit</Link>
          <Link href="/gallery" className="py-3 font-semibold text-(--blue) hover:underline">See the clinic →</Link>
        </div>
      </div>
    </div>
  </Interior>;
}
