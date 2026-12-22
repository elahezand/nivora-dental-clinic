import { dentistFrame } from "../ui/classes";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { sampleDoctors } from "./doctors";

export function DoctorProfiles() {
  return <ul className="grid gap-10 md:grid-cols-3 md:gap-[3%]">
    {sampleDoctors.map(({ id, name, role, position, bio }) =>
      <li key={id} className="group mx-auto motion-safe:animate-rise motion-safe:nth-2:[animation-delay:100ms]
        motion-safe:nth-3:[animation-delay:200ms] surface-card flex w-full max-w-100 flex-col overflow-hidden">
        <div className={dentistFrame}>
          <Image src="/images/clinic/dentists-cutout.webp" alt="" fill sizes="(max-width: 434px) 276vw, (max-width: 767px) 1200px, (max-width: 1369px) 87vw, 1200px"
            className="origin-bottom object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035] motion-safe:group-focus-within:scale-[1.035]" style={{ objectPosition: position }} />
        </div>
        <div className="flex flex-1 flex-col border-t border-(--rule) p-5 sm:p-6">
          <h2 className="text-[clamp(23px,2.2vw,32px)] font-semibold tracking-tight">{name}</h2>
          <p className="mt-1 font-medium text-(--blue)">{role}</p>
          <p className="mt-3 mb-5 leading-relaxed text-(--muted)">{bio}</p>
          <Link href={`/book?doctor=${id}`} aria-label={`Book a demo visit with ${name}`}
            className="mt-auto inline-flex min-h-12 items-center justify-between gap-2 rounded-xl bg-(--surface-tint) px-4 font-semibold text-(--blue) motion-safe:transition-colors hover:bg-(--primary-action) hover:text-white">
            Book a demo visit <ArrowRight size={17} />
          </Link>
        </div>
      </li>
    )}
  </ul>;
}
