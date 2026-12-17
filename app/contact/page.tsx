import type { Metadata } from "next";
import { Clock, MapPin, Phone } from "lucide-react";
import { Interior } from "../../components/layout/interior";

export const metadata: Metadata = { title: "Contact & Location" };

export default function ContactPage() {
  return <Interior title="Contact & location" description="This demo uses a fictional address, schedule and reception details.">
    <div className="interior-grid">
      <article className="interior-card"><MapPin aria-hidden="true" /><h2>Clinic address</h2><p>24 Nivora Crescent, Suite 300<br />Brookhaven, NY</p></article>
      <article className="interior-card"><Clock aria-hidden="true" /><h2>Opening hours</h2><p>Monday to Friday · 9 am – 5 pm<br />Closed on weekends</p></article>
      <article className="interior-card"><Phone aria-hidden="true" /><h2>Reception</h2><p>+1 (212) 555-0146<br />hello@nivora.example</p></article>
    </div>
  </Interior>;
}
