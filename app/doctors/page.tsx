import type { Metadata } from "next";
import { DoctorProfiles } from "../../components/clinic/doctor-profiles";
import { Interior } from "../../components/layout/interior";

export const metadata: Metadata = { title: "Our Doctors" };

export default function DoctorsPage() {
  return <Interior title="Our doctors" description="Meet the team behind your care.">
    <DoctorProfiles heading="h2" />
  </Interior>;
}
