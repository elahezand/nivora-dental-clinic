import { interiorLink } from "../../components/ui/classes";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Images, Stethoscope } from "lucide-react";
import { Interior } from "../../components/layout/interior";
import emmaPortrait from "../../public/images/nurse/emma-about.webp";

export const metadata: Metadata = { title: "About Nivora" };

const topics = [
  {
    title: "Get to know your dentist",
    copy: "Read about each dentist’s approach, then choose who you’d like to see for your demo visit.",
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
      <section aria-labelledby="about-emma-title" className="grid items-end overflow-hidden rounded-[26px] border border-(--rule) bg-(--surface-tint) sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div className="self-center px-6 pt-7 sm:p-8 lg:p-12">
          <h2 id="about-emma-title" className="font-heading text-[clamp(28px,4.2vw,52px)] leading-[1.08] font-semibold tracking-tight text-balance">Meet Emma, your virtual guide</h2>
          <p className="mt-4 max-w-[43ch] leading-relaxed text-(--muted)">Tell Emma what you’d like to discuss and she’ll help you explore services and pick a sample visit time.</p>
          <Link className={interiorLink} href="/#emma">Talk to Emma <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        <div className="relative min-w-0 justify-self-center">
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 aspect-square rounded-t-full border border-b-0 border-(--rule) bg-(--surface)/55" />
          <Image src={emmaPortrait} alt="" sizes="(min-width: 1024px) 310px, (min-width: 640px) 240px, 176px"
            className="relative z-10 mx-auto mt-5 block h-auto w-44 filter-none sm:w-60 lg:w-[310px]" />
        </div>
      </section>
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
