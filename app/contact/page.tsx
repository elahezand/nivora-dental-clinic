import type { Metadata } from "next";
import { Clock, MapPin, Phone } from "lucide-react";
import { Interior } from "../../components/layout/interior";

export const metadata: Metadata = { title: "Contact & Location" };

export default function ContactPage() {
  return <Interior title="Contact & location" description="Find the details you’ll need before visiting Nivora Dental Clinic.">
    <div className="interior-grid">
      <article className="interior-card"><MapPin aria-hidden="true" /><h2>Clinic address</h2><p>Our address and directions will be published here.</p></article>
      <article className="interior-card"><Clock aria-hidden="true" /><h2>Opening hours</h2><p>Opening hours will be published here once confirmed.</p></article>
      <article className="interior-card"><Phone aria-hidden="true" /><h2>Reception</h2><p>Reception phone and email details are coming soon.</p></article>
    </div>
  </Interior>;
}
