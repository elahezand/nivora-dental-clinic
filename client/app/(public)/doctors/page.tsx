import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DoctorProfiles } from "../../../components/clinic/doctor-profiles";
import { Interior } from "../../../components/layout/interior";
import { interiorLink, interiorNotice } from "../../../components/ui/classes";

export const metadata: Metadata = { title: "Our Doctors" };

export default function DoctorsPage() {
  return <Interior title="Our doctors" description="Who would you like to meet? Choose a dentist profile for your visit.">
    <div className={`${interiorNotice} mb-6`}>
      <p className="text-sm text-(--muted) sm:text-base">Not sure who to see? Start with a first-visit checkup and we’ll help you choose.</p>
      <Link href="/first-visit" className={`${interiorLink} mx-0 text-sm`}>
        Read the first visit guide <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </div>
    <DoctorProfiles />
  </Interior>;
}
