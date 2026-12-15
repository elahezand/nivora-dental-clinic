import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Interior } from "../../components/layout/interior";

export const metadata: Metadata = { title: "About Nivora" };

export default function AboutPage() {
  return <Interior title="About Nivora Dental Clinic" description="Dental care and aesthetic dentistry.">
    <div className="interior-split">
      <div className="interior-card">
        <h2>Start with your questions</h2>
        <p>Explore the care options and use the visit planner to think through what you’d like to discuss.</p>
        <Link className="interior-link" href="/services">Explore dental services</Link>
        <h2>Meet Emma, your virtual guide</h2>
        <p>Emma helps you find services, visit planning, and clinic information from the home page.</p>
        <Link className="interior-link" href="/#emma">Meet Emma</Link>
      </div>
      <figure className="interior-figure about-portrait">
        <Image src="/images/nurse/emma.webp" width={882} height={1285} sizes="300px" alt="Emma, Nivora’s illustrated virtual guide" />
      </figure>
    </div>
  </Interior>;
}
