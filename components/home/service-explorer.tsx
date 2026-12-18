import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "../clinic/services";

function DentureIcon() {
  return <svg className="service-art art-dentures" viewBox="0 0 160 166" aria-hidden="true">
    <defs>
      <linearGradient id="denture-rim" x2="0" y2="1">
        <stop stopColor="#647685"/><stop offset=".16" stopColor="#faffff"/>
        <stop offset=".33" stopColor="#95dce6"/><stop offset=".66" stopColor="#3091a7"/>
        <stop offset=".9" stopColor="#14506a"/><stop offset="1" stopColor="#092b40"/>
      </linearGradient>
      <radialGradient id="denture-enamel" cx=".38" cy=".3" r=".76">
        <stop stopColor="#fff"/><stop offset=".32" stopColor="#e6e6e8"/>
        <stop offset=".75" stopColor="#c2c1c5"/><stop offset=".94" stopColor="#888b95"/>
        <stop offset="1" stopColor="#535667"/>
      </radialGradient>
      <g id="denture-crown">
        <path fill="url(#denture-enamel)" stroke="#626575" strokeWidth=".8" d="M-13 12Q-17-15 0-16Q17-15 13 12Q12 17 0 17T-13 12"/>
        <path fill="white" opacity=".8" d="M-10 0Q-10-12 3-11Q-6-8-10 0"/>
      </g>
      <g id="denture-plate">
        <path fill="url(#denture-rim)" stroke="#a3b5c5" d="M9 50Q4 16 25 26Q80 48 135 26Q156 16 151 50C146 83 14 83 9 50Z"/>
        <path fill="none" stroke="#ddfcff" strokeWidth="2" opacity=".8" d="M13 36Q80 75 147 36"/>
        <use href="#denture-crown" transform="translate(19 52) rotate(-18) scale(.7 .78)"/>
        <use href="#denture-crown" transform="translate(141 52) rotate(18) scale(.7 .78)"/>
        <use href="#denture-crown" transform="translate(40 60) rotate(-11) scale(.86 .92)"/>
        <use href="#denture-crown" transform="translate(120 60) rotate(11) scale(.86 .92)"/>
        <use href="#denture-crown" transform="translate(66 65) rotate(-4)"/>
        <use href="#denture-crown" transform="translate(94 65) rotate(4)"/>
      </g>
    </defs>
    <use href="#denture-plate" transform="translate(8 163) scale(.9 -.91)"/>
    <use href="#denture-plate"/>
  </svg>;
}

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
          {id === "dentures" ? <DentureIcon /> : <span className={`service-art art-${id}`} aria-hidden="true" />}
          {name}
        </Link>
      </li>)}
    </ul>
    <Link className="all-services" href="/services">All dental services <ArrowUpRight size={17} aria-hidden="true" /></Link>
  </div>;
}
