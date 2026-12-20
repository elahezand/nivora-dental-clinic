import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Interior } from "../../components/layout/interior";
import { services } from "../../components/clinic/services";

export const metadata: Metadata = { title: "Dental Services" };

export default function ServicesPage() {
  return <Interior layout="split" title="Dental services"
    description="Explore each type of care. Select a service to carry it into your demo booking."
    visual={<Image src="/images/clinic/treatment-room-photoreal.webp" alt="Dental chair in the treatment room"
      width={1536} height={1024} sizes="(min-width: 1024px) 36vw, 92vw"
      className="mt-6 aspect-[3/1] w-full rounded-2xl object-cover lg:aspect-[4/3] lg:max-h-[42dvh]" />}>
    <ul className="motion-safe:[&_li]:animate-rise motion-safe:[&_li:nth-child(2)]:[animation-delay:60ms]
      motion-safe:[&_li:nth-child(3)]:[animation-delay:120ms] motion-safe:[&_li:nth-child(n+4)]:[animation-delay:180ms]
      divide-y divide-(--rule) border-y border-(--rule)">
      {services.map(({ id, name, icon: Icon, description }) =>
        <li id={id} key={id} className="scroll-mt-6 border-l-4 border-l-transparent target:border-l-(--blue) target:bg-(--surface-tint)">
          <Link href={`/book?service=${id}`}
            className="group motion-safe:transition-colors motion-safe:duration-300 grid grid-cols-[auto_1fr_auto] items-start gap-3 px-2 py-6 hover:bg-(--surface) focus-within:bg-(--surface) sm:gap-5 sm:px-4">
            <span className="mt-1 text-(--blue) motion-safe:transition-transform motion-safe:group-hover:-rotate-6 motion-safe:group-hover:scale-110"><Icon size={28} aria-hidden="true" /></span>
            <div>
              <h2 className="text-xl font-semibold tracking-tight group-hover:text-(--blue) sm:text-2xl">{name}</h2>
              <p className="mt-1.5 max-w-[54ch] leading-relaxed text-(--muted)">{description}</p>
              <span className="mt-3 inline-block text-sm font-semibold text-(--blue) group-hover:underline">Choose for demo visit</span>
            </div>
            <ArrowUpRight aria-hidden="true" className="mt-1 text-(--blue) motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
          </Link>
        </li>
      )}
    </ul>
  </Interior>;
}
