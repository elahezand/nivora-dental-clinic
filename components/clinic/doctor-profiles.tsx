import { interiorLink } from "../ui/classes";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { sampleDoctors } from "./doctors";

export function DoctorProfiles() {
  return <ul className="grid gap-10 md:grid-cols-3 md:gap-x-[3%]">
    {sampleDoctors.map(({ id, name, role, position, bio }) =>
      <li key={id} className="group mx-auto motion-safe:animate-rise motion-safe:nth-2:[animation-delay:100ms]
        motion-safe:nth-3:[animation-delay:200ms] flex w-full min-w-0 max-w-100 flex-col">
        <div className="relative aspect-square overflow-hidden rounded-t-[48%] bg-(--surface-tint) group-even:bg-(--warm-tint)">
          <Image src="/images/clinic/dentists-cutout.webp" alt="" fill sizes="(max-width: 434px) 276vw, (max-width: 767px) 1200px, (max-width: 1369px) 87vw, 1200px"
            className="origin-bottom object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035] motion-safe:group-focus-within:scale-[1.035]" style={{ objectPosition: position }} />
        </div>
        <div className="flex flex-1 flex-col items-start pt-5">
          <h2 className="font-heading text-[clamp(23px,2.2vw,32px)] font-semibold tracking-tight">{name}</h2>
          <p className="mt-1 font-medium text-(--blue)">{role}</p>
          <p className="mt-3 mb-5 leading-relaxed text-(--muted)">{bio}</p>
          <Link href={`/book?doctor=${id}`} aria-label={`Choose ${name} for a demo visit`}
            className={`${interiorLink} mt-auto`}>
            Choose {name} <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </li>
    )}
  </ul>;
}
