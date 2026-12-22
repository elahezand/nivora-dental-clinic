import type { Metadata } from "next";
import { DoctorProfiles } from "../../components/clinic/doctor-profiles";
import { Interior } from "../../components/layout/interior";

export const metadata: Metadata = { title: "Our Doctors" };

export default function DoctorsPage() {
  return <Interior title="Our doctors" description="Who would you like to meet? Choose a sample profile for your demo visit.">
    <DoctorProfiles />
  </Interior>;
}
