import { interiorLink } from "../../components/ui/classes";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Images, Stethoscope, UserRound } from "lucide-react";
import { Interior } from "../../components/layout/interior";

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
  {
    title: "Meet Emma, your virtual guide",
    copy: "Tell Emma what you’d like to discuss. She’ll suggest a sample time for your visit.",
    href: "/#emma",
    label: "Meet Emma",
    icon: UserRound,
  },
];

export default function AboutPage() {
  return <Interior title="About Nivora Dental Clinic" description="Meet the people behind Nivora and see where your first visit begins.">
    <div className="grid items-start gap-8 lg:grid-cols-[1.35fr_0.85fr] lg:gap-12">
      <ul className="grid gap-4">
        {topics.map(({ title, copy, href, label, icon: Icon }) => (
          <li key={title} className="surface-card p-5 sm:p-6">
            <div className="flex items-start gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-(--surface-tint) text-(--blue)">
                <Icon size={22} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
                <p className="mt-2 leading-relaxed text-(--muted)">{copy}</p>
                <Link className={interiorLink} href={href}>{label} <ArrowRight size={16} aria-hidden="true" /></Link>
              </div>
            </div>
          </li>
        ))}
        <li>
          <Link className={interiorLink} href="/first-visit">First visit guide <ArrowRight size={16} aria-hidden="true" /></Link>
        </li>
      </ul>
      <figure className="overflow-hidden border border-(--rule) rounded-[var(--card-radius)] bg-(--surface-tint) [&_img]:block
        [&_img]:w-full [&_img]:h-auto [&_figcaption]:py-3.5 [&_figcaption]:px-5 [&_figcaption]:text-(--muted)
        [&_figcaption]:bg-(--surface) grid [place-items:end_center] pt-4.5 lg:sticky lg:top-[calc(var(--nav-height)+2rem)]
        [background:radial-gradient(ellipse_at_top,var(--surface),var(--surface-tint))] [&_img]:max-w-57.5">
        <Image src="/images/nurse/emma.webp" width={882} height={1285} sizes="230px" alt="Emma, Nivora’s illustrated virtual guide" />
        <figcaption>Emma can help you compare services, dentists and sample visit times.</figcaption>
      </figure>
    </div>
  </Interior>;
}
