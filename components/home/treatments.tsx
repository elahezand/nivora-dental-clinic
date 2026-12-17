import Link from "next/link";
import { services } from "../clinic/services";

export function Treatments() {
  return <section id="treatments" className="treatments" aria-labelledby="treatments-title">
    <h2 id="treatments-title" className="sr-only">Our treatments</h2>
    <ul className="action-dock treatment-list">{services.map(({ id, name, icon: Icon }) =>
      <li key={id}>
        <Link href={`/services#${id}`}>
          <span className="treatment-icon"><Icon size={25} aria-hidden="true" /></span>
          <span className="treatment-name">{name}</span>
        </Link>
      </li>
    )}</ul>
  </section>;
}
