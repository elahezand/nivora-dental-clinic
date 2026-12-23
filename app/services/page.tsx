import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Interior } from "../../components/layout/interior";
import { services } from "../../components/clinic/services";

export const metadata: Metadata = { title: "Dental Services" };

export default function ServicesPage() {
  return <Interior layout="split" title="Dental services"
    description="What’s on your mind? Pick a service to start your demo visit."
    visual={<div className="relative mt-6 aspect-[3/1] w-full surface-card overflow-hidden [container-type:size] lg:aspect-[4/3] lg:max-h-[42dvh]">
      <div data-room="treatment-room" className="photo-lamps absolute top-1/2 left-1/2 w-[max(100cqw,150cqh)] -translate-1/2 aspect-[3/2]">
        <Image src="/images/clinic/treatment-room-photoreal.webp" alt="Dental chair in the treatment room"
          fill sizes="(min-width: 1024px) 36vw, 92vw" />
      </div>
    </div>}>
    <ul className="motion-safe:[&_li]:animate-rise motion-safe:[&_li:nth-child(2)]:[animation-delay:60ms]
      motion-safe:[&_li:nth-child(3)]:[animation-delay:120ms] motion-safe:[&_li:nth-child(n+4)]:[animation-delay:180ms]
      surface-card overflow-hidden divide-y divide-(--rule)">
      {services.map(({ id, name, icon: Icon, description }) =>
        <li id={id} key={id} className="scroll-mt-6 border-l-4 border-l-transparent target:border-l-(--blue) target:bg-(--surface-tint)">
          <Link href={`/book?service=${id}`}
            className="group motion-safe:transition-colors motion-safe:duration-250 grid grid-cols-[auto_1fr_auto] items-start gap-4 px-4 py-6 hover:bg-(--surface-soft) focus-within:bg-(--surface-soft) sm:gap-5 sm:px-6">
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
