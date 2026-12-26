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

  return <div className="grid grid-cols-[46%_minmax(0,1fr)] items-center gap-[clamp(16px,3vw,48px)] max-w-330 my-0 mx-auto max-[681px]:grid-cols-[minmax(0,1fr)] max-[681px]:text-center" role="group" aria-roledescription="carousel" aria-label="Sample dentist profiles"
    onKeyDown={event => {
      if (event.key === "ArrowLeft") move(-1);
      if (event.key === "ArrowRight") move(1);
    }}>
    <div className={`${dentistFrame} dentist-portrait scene:max-w-[calc(var(--scene-height)_-_225px)] self-end justify-self-center w-[min(100%,460px)]
      shadow-(--shadow-soft) motion-safe:[&_img]:animate-[dentist-enter_.4s_ease-out] max-[681px]:w-[min(78%,255px)] max-[681px]:mb-5.5
      max-[681px]:[mask-image:linear-gradient(black_82%,transparent)]`} key={doctor.position}>
      <Image src="/images/clinic/dentists-cutout.webp" alt="" fill
        fetchPriority="low" sizes="(max-width: 680px) 765px, (max-width: 1086px) 127vw, 1380px"
        className="object-cover" style={{ objectPosition: doctor.position }} />
    </div>
    <div className="dentist-copy pt-0 pb-6.5 px-0 min-[1100px]:grid min-[1100px]:grid-cols-[max-content_1fr]
      min-[1100px]:items-center min-[1100px]:gap-x-[clamp(28px,4vw,64px)]
      min-[1100px]:[&_>_div:first-child]:col-span-full">
      <div aria-live="polite" aria-atomic="true">
        <div className="[&_h3]:text-[length:clamp(32px,4vw,54px)] [&_h3]:tracking-[-.035em] [&_h3]:font-semibold [&_strong]:block
          [&_strong]:text-(--blue) [&_strong]:text-[17px] [&_strong]:font-semibold [&_strong]:mt-1.5 [&_p]:text-(--muted) [&_p]:max-w-[58ch]
          [&_p]:text-[length:clamp(16px,1.3vw,18.5px)] [&_p]:mt-4 [&_p]:mb-6 [&_p]:mx-0 [&_p]:min-h-[3.1em]
          motion-safe:animate-[dentist-enter_.4s_ease-out] max-[681px]:[&_p]:mx-auto" key={doctor.name}>
          <h3>{doctor.name}</h3>
          <strong>{doctor.role}</strong>
          <p>{doctor.bio}</p>
        </div>
      </div>
      <div className="mb-6 hidden flex-wrap items-center gap-2 py-2.5 lg:col-span-full lg:flex" role="group" aria-label="Choose a dentist">
        {sampleDoctors.map((item, i) => <button key={item.id} type="button" aria-pressed={i === index}
          onClick={() => setIndex(i)} className="flex items-center gap-2.5 rounded-full border border-transparent p-1 pr-3.5 text-sm font-semibold
          hover:bg-(--control-surface) hover:border-(--rule) aria-pressed:bg-(--primary-action) aria-pressed:text-white aria-pressed:shadow-[0_8px_18px_-8px_#0e294b80] motion-safe:transition-all motion-safe:duration-200">
          <span className="relative size-9 overflow-hidden rounded-full bg-[#dcecff] ring-1 ring-white/40">
            <Image src="/images/clinic/dentists-cutout.webp" alt="" fill sizes="120px" className="object-cover" style={{ objectPosition: item.position }} />
          </span>
          {item.name}
        </button>)}
      </div>
      <Link className={planLink} href={`/book?doctor=${doctor.id}`}>
        <CalendarDays size={18} aria-hidden="true" /> Book a demo visit
      </Link>
      <div className="dentist-controls flex items-center gap-3.5 mt-6.5 [&_span]:[font-variant-numeric:tabular-nums]
        [&_span]:text-[13.5px] [&_span]:font-semibold [&_span]:tracking-[.08em] [&_span]:text-(--muted)
        [&_button]:grid [&_button]:place-items-center
        [&_button]:w-11 [&_button]:h-11 [&_button]:rounded-full [&_button]:border [&_button]:bg-(--surface)
        [&_button]:[border-color:light-dark(#b7cbe0,#587ea4)] [&_button:hover]:bg-(--control-surface) [&_button:hover]:border-(--blue)
        motion-safe:[&_button]:transition-colors [&_a]:text-(--blue) [&_a]:font-semibold
        [&_a]:underline [&_a]:[text-underline-offset:4px] [&_a]:text-[14px] min-[1100px]:mt-0
        max-[681px]:justify-center max-[681px]:gap-3 max-[681px]:flex-wrap">
        <button type="button" aria-label="Previous dentist" onClick={() => move(-1)}><ArrowLeft size={18} /></button>
        <span>{String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}</span>
        <button type="button" aria-label="Next dentist" onClick={() => move(1)}><ArrowRight size={18} /></button>
        <Link href="/doctors">All dentists</Link>
      </div>
    </div>
  </div>;
}
