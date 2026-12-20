"use client";

import { dentistFrame, planLink } from "../ui/classes";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CalendarDays } from "lucide-react";
import { useState } from "react";
import { sampleDoctors } from "../clinic/doctors";

const count = sampleDoctors.length;

export function DentistSlider() {
  const [index, setIndex] = useState(0);
  const doctor = sampleDoctors[index];
  const move = (step: number) => setIndex(current => (current + step + count) % count);

  return <div className="grid grid-cols-[46%_minmax(0,1fr)] items-center max-w-330 my-0 mx-auto max-[681px]:grid-cols-[minmax(0,1fr)] max-[681px]:text-center" role="group" aria-roledescription="carousel" aria-label="Sample dentist profiles"
    onKeyDown={event => {
      if (event.key === "ArrowLeft") move(-1);
      if (event.key === "ArrowRight") move(1);
    }}>
    <div className={`${dentistFrame} dentist-portrait scene:max-w-[calc(var(--scene-height)_-_225px)] self-end justify-self-center w-[min(100%,460px)]
      motion-safe:[&_img]:animate-[dentist-enter_.4s_ease-out] max-[681px]:w-[min(78%,255px)] max-[681px]:mb-5.5
      max-[681px]:[mask-image:linear-gradient(black_80%,transparent)]`} key={doctor.position}>
      <Image src="/images/clinic/dentists-cutout.webp" alt="" fill
        fetchPriority="low" sizes="(max-width: 680px) 765px, (max-width: 1086px) 127vw, 1380px"
        className="object-cover" style={{ objectPosition: doctor.position }} />
    </div>
    <div className="dentist-copy pt-0 pb-6.5 px-0 min-[1100px]:grid min-[1100px]:grid-cols-[max-content_1fr]
      min-[1100px]:items-center min-[1100px]:gap-x-[clamp(28px,4vw,64px)]
      min-[1100px]:[&_>_div:first-child]:col-span-full">
      <div aria-live="polite" aria-atomic="true">
        <div className="[&_h3]:text-[length:clamp(32px,4vw,56px)] [&_h3]:tracking-[-.04em] [&_h3]:font-semibold [&_strong]:block
          [&_strong]:text-(--blue) [&_strong]:text-[18px] [&_strong]:mt-1.5 [&_p]:text-(--muted) [&_p]:max-w-[60ch]
          [&_p]:text-[length:clamp(16px,1.35vw,19px)] [&_p]:mt-4 [&_p]:mb-5.5 [&_p]:mx-0 [&_p]:min-h-[3.1em]
          motion-safe:animate-[dentist-enter_.4s_ease-out] max-[681px]:[&_p]:mx-auto" key={doctor.name}>
          <h3>{doctor.name}</h3>
          <strong>{doctor.role}</strong>
          <p>{doctor.bio}</p>
        </div>
      </div>
      <div className="mb-6 hidden flex-wrap items-center gap-2 border-y border-(--rule) py-3 lg:col-span-full lg:flex" role="group" aria-label="Choose a dentist">
        {sampleDoctors.map((item, i) => <button key={item.id} type="button" aria-pressed={i === index}
          onClick={() => setIndex(i)} className="flex items-center gap-2 rounded-full p-1 pr-3 text-sm font-semibold hover:bg-(--control-surface) aria-pressed:bg-(--home-navy) aria-pressed:text-white">
          <span className="relative size-10 overflow-hidden rounded-full bg-[#dcecff]">
            <Image src="/images/clinic/dentists-cutout.webp" alt="" fill sizes="120px" className="object-cover" style={{ objectPosition: item.position }} />
          </span>
          {item.name}
        </button>)}
      </div>
      <Link className={planLink} href={`/book?doctor=${doctor.id}`}>
        <CalendarDays size={18} aria-hidden="true" /> Book a demo visit
      </Link>
      <div className="dentist-controls flex items-center gap-4 mt-6.5 [&_span]:[font-variant-numeric:tabular-nums]
        [&_span]:text-[14px] [&_span]:tracking-[.08em] [&_button]:grid [&_button]:place-items-center
        [&_button]:w-11 [&_button]:h-11 [&_button]:rounded-full [&_button]:border
        [&_button]:[border-color:light-dark(#829ebc,#7399bf)] [&_button:hover]:bg-(--surface) [&_a]:text-(--blue)
        [&_a]:underline [&_a]:[text-underline-offset:4px] [&_a]:text-[14px] min-[1100px]:mt-0
        max-[681px]:justify-center max-[681px]:gap-3 max-[681px]:flex-wrap">
        <button type="button" aria-label="Previous dentist" onClick={() => move(-1)}><ArrowLeft size={19} /></button>
        <span>{String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}</span>
        <button type="button" aria-label="Next dentist" onClick={() => move(1)}><ArrowRight size={19} /></button>
        <Link href="/doctors">All dentists</Link>
      </div>
    </div>
  </div>;
}
