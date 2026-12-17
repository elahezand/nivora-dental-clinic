"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CalendarDays } from "lucide-react";
import { useState } from "react";
import { sampleDoctors } from "../clinic/doctor-profiles";

const count = sampleDoctors.length;

export function DentistSlider() {
  const [index, setIndex] = useState(0);
  const doctor = sampleDoctors[index];
  const move = (step: number) => setIndex(current => (current + step + count) % count);

  return <div className="dentist-slider" role="group" aria-roledescription="carousel" aria-label="Sample dentist profiles"
    onKeyDown={event => {
      if (event.key === "ArrowLeft") move(-1);
      if (event.key === "ArrowRight") move(1);
    }}>
    <div className="dentist-portrait" key={doctor.position}>
      <Image src="/images/clinic/dentists-cutout.png" alt="" fill
        sizes="(max-width: 680px) 840px, min(127vw, 1470px)"
        style={{ objectFit: "cover", objectPosition: doctor.position }} />
    </div>
    <div className="dentist-copy">
      <div aria-live="polite" aria-atomic="true">
        <div className="dentist-details" key={doctor.name}>
          <h3>{doctor.name}</h3>
          <strong>{doctor.role}</strong>
          <p>{doctor.bio}</p>
        </div>
      </div>
      <Link className="home-plan-link" href={`/book?doctor=${doctor.id}`}>
        <CalendarDays size={18} aria-hidden="true" /> Book a demo visit
      </Link>
      <div className="dentist-controls">
        <button type="button" aria-label="Previous dentist" onClick={() => move(-1)}><ArrowLeft size={19} /></button>
        <span>{String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}</span>
        <button type="button" aria-label="Next dentist" onClick={() => move(1)}><ArrowRight size={19} /></button>
        <Link href="/doctors">All dentists</Link>
      </div>
    </div>
  </div>;
}
