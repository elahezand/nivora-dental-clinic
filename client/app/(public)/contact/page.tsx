import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { Interior } from "../../../components/layout/interior";
import { EmmaCard } from "../../../components/nurse/emma-card";

export const metadata: Metadata = { title: "Contact & Location" };

export default function ContactPage() {
  return <Interior title="Contact & location" description="The address, hours and reception details shown here are illustrative.">
    <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-stretch lg:gap-12">
      <EmmaCard portrait="contact" label="Emma introduces contact details" title="Contact reception">I’m Emma. These hours and reception details are illustrative. You can still send a visit request and we’ll keep it with your account.</EmmaCard>
      <div className="surface-card grid min-w-0 divide-y divide-(--rule) px-6 sm:px-7">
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
          <span className="row-span-3 grid size-11 place-items-center rounded-2xl bg-(--surface-tint) text-(--blue)"><Phone size={20} aria-hidden="true" /></span>
          <h2 className="text-lg font-semibold">Reception</h2>
          <p className="mt-1.5 leading-relaxed">
            <a className="font-semibold text-(--blue) hover:underline" href="tel:+12125550146">+1 (212) 555-0146</a>
          </p>
          <p className="mt-1 flex items-center gap-2 leading-relaxed">
            <Mail size={16} aria-hidden="true" className="text-(--blue)" />
            <a className="font-semibold wrap-anywhere text-(--blue) hover:underline" href="mailto:hello@nivora.example">hello@nivora.example</a>
          </p>
        </article>
        <div className="flex flex-wrap items-center gap-3 py-5">
          <Link className="action-primary" href="/book">Request a visit</Link>
          <Link href="/gallery" className="action-secondary">See the clinic <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </div>
    </div>
  </Interior>;
}
