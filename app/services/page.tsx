import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Interior } from "../../components/layout/interior";
import { services } from "../../components/clinic/services";
import { EmmaIntro } from "../../components/nurse/emma-intro";

export const metadata: Metadata = { title: "Dental Services" };

export default function ServicesPage() {
  return <Interior layout="split" title="Dental services"
    description="What’s on your mind? Pick a service to start your demo visit."
    visual={<div className="mt-6">
      <EmmaIntro portrait="services" label="Emma introduces dental services" message="I’m Emma. Pick a service that matches what you’d like to discuss, and we can start a demo visit together." />
    </div>}>
    <ul className="motion-safe:[&_li]:animate-rise motion-safe:[&_li:nth-child(2)]:[animation-delay:60ms]
      motion-safe:[&_li:nth-child(3)]:[animation-delay:120ms] motion-safe:[&_li:nth-child(n+4)]:[animation-delay:180ms]
      grid gap-3">
      {services.map(({ id, name, icon: Icon, description }) =>
        <li id={id} key={id} className="scroll-mt-6">
          <Link href={`/book?service=${id}`}
            className="group surface-card motion-safe:transition-all motion-safe:duration-250 grid grid-cols-[auto_1fr_auto] items-start gap-4 p-5 hover:-translate-y-0.5 hover:border-(--blue)/35 hover:shadow-(--shadow-lift) focus-within:border-(--blue)/35 sm:gap-5 sm:p-6">
            <span className="mt-0.5 grid size-12 place-items-center rounded-2xl bg-(--surface-tint) text-(--blue) motion-safe:transition-all motion-safe:group-hover:bg-(--home-navy) motion-safe:group-hover:text-white"><Icon size={24} aria-hidden="true" /></span>
            <div>
              <h2 className="text-xl font-semibold tracking-tight group-hover:text-(--blue) sm:text-2xl">{name}</h2>
              <p className="mt-1.5 max-w-[54ch] leading-relaxed text-(--muted)">{description}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-(--blue) group-hover:underline">Choose for demo visit</span>
            </div>
            <span className="mt-1 grid size-9 place-items-center rounded-full bg-(--surface-soft) text-(--blue) motion-safe:transition-all motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:bg-(--control-surface)">
              <ArrowUpRight size={18} aria-hidden="true" />
            </span>
          </Link>
        </li>
      )}
    </ul>
  </Interior>;
}
