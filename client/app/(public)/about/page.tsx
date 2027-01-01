import { interiorLink } from "../../../components/ui/classes";
import type { Metadata } from "next";

import Link from "next/link";
import { ArrowRight, Images, Stethoscope } from "lucide-react";
import { Interior } from "../../../components/layout/interior";
import { EmmaCard } from "../../../components/nurse/emma-card";

export const metadata: Metadata = { title: "About Nivora" };

const topics = [
  {
    title: "Get to know your dentist",
    copy: "Read about each dentist’s approach, then choose who you’d like to see for your visit.",
    href: "/doctors",
    label: "Meet our dentists",
    icon: Stethoscope,
  },
  {
    title: "Inside the clinic",
    copy: "Take a look around reception, the treatment room and the imaging suite before your visit.",
    href: "/gallery",
    label: "Explore the rooms",
    icon: Images,
  },
];

export default function AboutPage() {
  return <Interior title="About Nivora Dental Clinic" description="Meet the people behind Nivora and see where your first visit begins.">
    <div className="grid gap-9 md:gap-12">
      <EmmaCard portrait="about" label="About Emma" title="Meet Emma, your virtual guide">Tell Emma what you’d like to discuss and she’ll help you explore services and pick a preferred time.</EmmaCard>
      <ul className="grid gap-6 md:grid-cols-2 md:gap-x-10">
        {topics.map(({ title, copy, href, label, icon: Icon }) => (
          <li key={title} className="border-t border-(--rule) pt-5">
            <h2 className="flex items-center gap-3 font-heading text-2xl font-semibold tracking-tight">
              <Icon size={22} className="shrink-0 text-(--blue)" aria-hidden="true" />
              {title}
            </h2>
            <p className="mt-3 max-w-[48ch] leading-relaxed text-(--muted)">{copy}</p>
            <Link className={interiorLink} href={href}>{label} <ArrowRight size={16} aria-hidden="true" /></Link>
          </li>
        ))}
      </ul>
      <div className="border-t border-(--rule) pt-2">
        <Link className={interiorLink} href="/first-visit">First visit guide <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    </div>
  </Interior>;
}
