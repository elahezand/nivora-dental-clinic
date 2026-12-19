import type { Metadata } from "next";
import { DoctorProfiles } from "../../components/clinic/doctor-profiles";
import { Interior } from "../../components/layout/interior";

export const metadata: Metadata = { title: "Our Doctors" };

export default function DoctorsPage() {
  return <Interior title="Our doctors" description="Explore these sample profiles and choose a dentist for your demo visit.">
    <DoctorProfiles />
  </Interior>;
}
