import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Interior } from "../../../components/layout/interior";
import { EmmaCard } from "../../../components/nurse/emma-card";
import { services } from "../../../components/clinic/services";

export const metadata: Metadata = { title: "Dental Services" };

export default function ServicesPage() {
  return <Interior layout="split" title="Dental services"
    description="Choose a service to start your visit request. You can change it before you submit."
    visual={<div className="mt-6 lg:sticky lg:top-[calc(var(--nav-height)+1rem)]">
      <EmmaCard portrait="services" label="Emma introduces dental services" title="Where should I start?">I’m Emma. If you’re unsure where to start, choose Checkups & general care. You can change it on the next page.</EmmaCard>
    </div>}>
    <ul className="motion-safe:[&_li]:animate-rise motion-safe:[&_li:nth-child(2)]:[animation-delay:60ms]
      motion-safe:[&_li:nth-child(3)]:[animation-delay:120ms] motion-safe:[&_li:nth-child(n+4)]:[animation-delay:180ms]
      divide-y divide-(--rule) border-y border-(--rule)">
      {services.map(({ id, name, icon: Icon, description }) =>
        <li id={id} key={id} className="scroll-mt-6 target:bg-(--surface-tint)">
          <Link href={`/book?service=${id}`}
            className="group grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3 px-2 py-5 hover:bg-(--surface-soft) motion-safe:transition-colors sm:gap-5 sm:px-4 sm:py-6">
            <span className="mt-1 text-(--blue)"><Icon size={24} aria-hidden="true" /></span>
            <div>
              <h2 className="text-xl font-semibold tracking-tight group-hover:text-(--blue) sm:text-2xl">{name}</h2>
              <p className="mt-1.5 max-w-[54ch] leading-relaxed text-(--muted)">{description}</p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-(--blue) group-hover:underline">
                Request a visit <ArrowUpRight size={16} aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
              </span>
            </div>
          </Link>
        </li>
      )}
    </ul>
  </Interior>;
}
