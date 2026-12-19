import { dentistFrame } from "../ui/classes";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export const sampleDoctors = [
  { id: "ellis", name: "Dr. Sara Ellis", role: "General dentist", position: "left", bio: "Sara helps patients plan routine care and talks through what to expect at a first checkup." },
  { id: "reed", name: "Dr. Daniel Reed", role: "Restorative dentist", position: "center", bio: "Daniel works with patients to compare options for repairing worn or damaged teeth." },
  { id: "lane", name: "Dr. Maya Lane", role: "Cosmetic dentist", position: "right", bio: "Maya starts each consultation by asking what you’d like to change about your smile." },
];

export function DoctorProfiles() {
  return <ul className="grid gap-10 md:grid-cols-3 md:gap-[3%]">
    {sampleDoctors.map(({ id, name, role, position, bio }) =>
      <li key={id} className="group mx-auto motion-safe:animate-rise motion-safe:nth-2:[animation-delay:100ms]
        motion-safe:nth-3:[animation-delay:200ms] flex w-full max-w-100 flex-col">
        <div className={dentistFrame}>
          <Image src="/images/clinic/dentists-cutout.png" alt="" fill sizes="(max-width: 767px) 1100px, 1200px"
            className="origin-bottom object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035] motion-safe:group-focus-within:scale-[1.035]" style={{ objectPosition: position }} />
        </div>
        <div className="flex flex-1 flex-col border-t border-(--rule) pt-5">
          <h2 className="text-[clamp(23px,2.2vw,32px)] font-semibold tracking-tight">{name}</h2>
          <p className="mt-1 font-medium text-(--blue)">{role}</p>
          <p className="mt-3 mb-5 leading-relaxed text-(--muted)">{bio}</p>
          <Link href={`/book?doctor=${id}`} aria-label={`Book a demo visit with ${name}`}
            className="mt-auto inline-flex w-fit items-center gap-2 font-semibold text-(--blue) hover:underline">
            Book a demo visit <ArrowRight size={17} />
          </Link>
        </div>
      </li>
    )}
  </ul>;
}
