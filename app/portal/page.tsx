import type { Metadata } from "next";
import Link from "next/link";
import { LockKeyhole } from "lucide-react";
import { Interior } from "../../components/layout/interior";

export const metadata: Metadata = { title: "Patient Portal" };

export default function PortalPage() {
  return <Interior title="Patient portal" description="Your future access point for appointments and dental records.">
    <div className="interior-card interior-card-wide">
      <LockKeyhole size={32} aria-hidden="true" />
      <h2>Online access is coming soon</h2>
      <p>Patient sign-in, appointment history, and records are currently unavailable.</p>
      <Link className="interior-link" href="/contact">Clinic contact information</Link>
    </div>
  </Interior>;
}
