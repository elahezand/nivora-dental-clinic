import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Interior } from "../../components/layout/interior";
import { services } from "../../components/clinic/services";

export const metadata: Metadata = { title: "Dental Services" };

export default function ServicesPage() {
  return <Interior title="Dental services" description="Explore the types of care you can discuss at a visit.">
    <div className="interior-grid">{services.map(({ id, name, icon: Icon, description }) =>
      <article id={id} className="interior-card" key={id}>
        <Icon size={34} aria-hidden="true" />
        <h2>{name}</h2><p>{description}</p>
        <Link className="interior-link" href={`/book?service=${id}`}>Plan a visit <ArrowRight size={16} /></Link>
      </article>
    )}</div>
  </Interior>;
}
