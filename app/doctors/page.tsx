import type { Metadata } from "next";
import Link from "next/link";
import { Stethoscope } from "lucide-react";
import { Interior } from "../../components/layout/interior";

export const metadata: Metadata = { title: "Our Doctors" };

export default function DoctorsPage() {
  return <Interior title="Our doctors" description="Meet the team behind your care.">
    <div className="interior-card interior-card-wide">
      <Stethoscope size={34} aria-hidden="true" />
      <h2>Doctor profiles are coming soon</h2>
      <p>In the meantime, you can explore the care options and choose what you’d like to discuss at a visit.</p>
      <Link className="interior-link" href="/services">Explore services</Link>
    </div>
  </Interior>;
}
