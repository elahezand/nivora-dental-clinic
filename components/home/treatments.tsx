import Link from "next/link";
import { services } from "../clinic/services";

export function Treatments() {
  return <section id="treatments" className="treatments" aria-labelledby="treatments-title">
    <h2 id="treatments-title" className="sr-only">Our treatments</h2>
    <ul className="treatment-list">{services.map(({ id, name, icon: Icon }) =>
      <li key={id}><Link href={`/services#${id}`}><Icon size={40} aria-hidden="true" /><span>{name}</span></Link></li>
    )}</ul>
  </section>;
}
