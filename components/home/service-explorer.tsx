import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "../clinic/services";

export function ServiceExplorer() {
  return <div className="service-explorer">
    <header className="home-section-heading">
      <div className="home-heading-label">
        <h2 id="home-services-title"><span>Find the dental care you need</span></h2>
        <p>Choose a service to see what it covers.</p>
      </div>
    </header>
    <ul className="service-options">
      {services.map(({ id, name }) => <li key={id}>
        <Link href={`/services#${id}`}>
          <span className={`service-art art-${id}`} aria-hidden="true" />
          {name}
        </Link>
      </li>)}
    </ul>
    <Link className="all-services" href="/services">All dental services <ArrowUpRight size={17} aria-hidden="true" /></Link>
  </div>;
}
