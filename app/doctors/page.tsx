import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DoctorProfiles } from "../../components/clinic/doctor-profiles";
import { Interior } from "../../components/layout/interior";

export const metadata: Metadata = { title: "Our Doctors" };

export default function DoctorsPage() {
  return <Interior title="Our doctors" description="Who would you like to meet? Choose a sample profile for your demo visit.">
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-[20px] border border-(--rule) bg-(--surface-tint) px-5 py-3.5">
      <p className="text-sm text-(--muted) sm:text-base">Not sure who to see? Start with a first-visit checkup and we’ll help you choose.</p>
      <Link href="/first-visit" className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3.5 text-sm font-semibold text-(--blue) hover:bg-(--control-surface) motion-safe:transition-colors">
        Read the first visit guide <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </div>
    <DoctorProfiles />
  </Interior>;
}
