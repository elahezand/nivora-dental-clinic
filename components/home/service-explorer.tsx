import { headingLabel, sectionHeading } from "../ui/classes";
import Image, { getImageProps } from "next/image";
import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "../clinic/services";

const { props: sprite } = getImageProps({
  src: "/images/clinic/service-icons.webp", alt: "", width: 540, height: 180,
});

const serviceArtFrame = `service-art w-[min(100%,clamp(82px,8vw,116px))] aspect-[480_/_500]
  motion-safe:[transition:transform_.28s_cubic-bezier(.2,.75,.25,1)] max-[640px]:w-[64px]`;
const serviceArt = `${serviceArtFrame} [background:var(--service-sprite)_var(--offset)_center_/_452.5%_144.8%_no-repeat]`;

const serviceArtwork: Record<string, string> = {
  general: "[--offset:0%] [clip-path:inset(0_10%_0_0)]",
  implants: "[--offset:24%] [clip-path:inset(0_11%_0_1%)]",
  orthodontics: "[--offset:50%]",
  cosmetic: "[--offset:76%] [clip-path:inset(0_4%_0_9%)]",
  preventive: "[--offset:100%] [clip-path:inset(0_0_0_7%)]",
  kids: "art-kids  before:content-[''] before:absolute before:[background:var(--service-sprite)_76%_center_/_452.5%_144.8%_no-repeat] before:[clip-path:inset(0_4%_0_9%)] before:inset-[3%_24%_21%_0] before:[transform:scaleX(-1)_rotate(9deg)] after:content-[''] after:absolute after:[background:var(--service-sprite)_76%_center_/_452.5%_144.8%_no-repeat] after:[clip-path:inset(0_4%_0_9%)] after:inset-[36%_0_6%_42%] after:[transform:rotate(10deg)]",
};

function DentureIcon() {
  return <svg className={`${serviceArt} art-dentures`} viewBox="0 0 160 166" aria-hidden="true">
    <defs>
      <linearGradient id="gum" x2="0" y2="1">
        <stop stopColor="#e3f9ff" /><stop offset=".45" stopColor="#a2d9e9" />
        <stop offset=".78" stopColor="#579cb8" /><stop offset="1" stopColor="#295875" />
      </linearGradient>
      <radialGradient id="porcelain" cx=".36" cy=".22" r=".83">
        <stop stopColor="white" /><stop offset=".55" stopColor="#f7fbff" />
        <stop offset=".85" stopColor="#d7dce1" /><stop offset="1" stopColor="#9ca8b4" />
      </radialGradient>
      <g id="molar">
        <path d="M-11-6Q-11-13 0-12Q12-13 11-5L9 7Q7 13 0 12Q-9 13-10 6Z" fill="url(#porcelain)" stroke="#8094a6" strokeWidth=".8"/>
        <path d="M-9-6Q-6-14 7-9Q12-4 5-2Q-8 1-9-6" fill="#fff" opacity=".8"/>
        <path d="M-5-6Q-1-3 5-7" stroke="#c6d3de" fill="none"/>
      </g>
      <g id="incisor">
        <path d="M-11-13Q-11-17-5-17H7Q12-17 11-10L9 9Q8 17 0 17Q-9 16-10 8Z" fill="url(#porcelain)" stroke="#8094a7" strokeWidth=".8"/>
        <path d="M-8 2V-12Q-8-15 5-14" stroke="white" strokeWidth="2" fill="none"/>
      </g>
    </defs>
    <g transform="rotate(-16 80 82)">
      <path d="M9 48C8 28 46 25 45 45C43 70 52 87 80 87S117 70 115 45C114 25 152 28 151 48L144 88C134 148 26 148 16 88Z"
        fill="#5288a4" stroke="#416782"/>
      <path d="M9 46C14 114 146 114 151 46L146 94C138 153 22 153 14 94Z" fill="url(#gum)" stroke="#507994"/>
      <path d="M21 99C40 140 120 140 139 99" fill="none" stroke="#d9f8ff" strokeWidth="2" opacity=".65"/>
      {[-1, 1].map(side => <g key={side} transform={`translate(80 0) scale(${side} 1)`}>
        <use href="#molar" transform="translate(53 35) scale(1.17 1)" />
        <use href="#molar" transform="translate(55 49) scale(1.2 1)" />
        <use href="#molar" transform="translate(55 64) scale(1.12 1.1)" />
        <use href="#incisor" transform="translate(48 79) rotate(18) scale(.85 .88)" />
        <use href="#incisor" transform="translate(31 88) rotate(11) scale(.95 1)" />
        <use href="#incisor" transform="translate(11 92) rotate(3)" />
      </g>)}
    </g>
  </svg>;
}

export function ServiceExplorer() {
  return <div className="w-[min(94%,1340px)] m-auto text-center [&_.home-section-heading]:[--blue:light-dark(#1e5c94,#9ed0ff)]
    [&_.home-section-heading]:mb-1.5 [&_.home-heading-label_p]:text-(--muted)
    [&_:focus-visible]:outline-(--blue)">
    <header className={sectionHeading}>
      <div className={headingLabel}>
        <h2 id="home-services-title"><span>Find the dental care you need</span></h2>
        <p>Start with what matters to you.</p>
      </div>
    </header>
    <ul style={{ "--service-sprite": `url("${sprite.src}")` } as CSSProperties} className="service-options mx-auto mt-4.5 grid max-w-280 grid-cols-2 gap-2.5 sm:mt-[clamp(24px,3.2vw,40px)] sm:grid-cols-4 sm:gap-4
      [&_li]:group [&_li]:min-w-0 [&_li]:text-center [&_.art-dentures]:bg-none
      [&_.art-dentures]:[filter:drop-shadow(0_3px_4px_#06142644)] [&_.art-kids]:relative [&_.art-kids]:bg-none
      [&_a]:relative [&_a]:grid [&_a]:h-full [&_a]:justify-items-center [&_a]:content-center [&_a]:gap-3.5 [&_a]:px-2.5 [&_a]:py-5
      [&_a]:rounded-[22px] [&_a]:border [&_a]:border-(--rule) [&_a]:bg-(--surface)
      [&_a]:shadow-(--shadow-soft)
      [&_a]:text-[length:clamp(14.5px,1.18vw,18px)] [&_a]:leading-[1.25] [&_a]:font-semibold [&_a]:text-balance
      motion-safe:[&_a]:transition-all motion-safe:[&_a]:duration-250
      [&_a:is(:hover,_:focus-visible)]:text-(--blue) [&_a:is(:hover,_:focus-visible)]:border-(--blue)/40
      [&_a:is(:hover,_:focus-visible)]:shadow-(--shadow-lift) motion-safe:[&_a:is(:hover,_:focus-visible)]:-translate-y-1
      motion-safe:[&_a:is(:hover,_:focus-visible)_.service-art]:[transform:translateY(-4px)_scale(1.06)]
      max-[640px]:[&_a]:rounded-[18px] max-[640px]:[&_a]:text-[13.5px] max-[640px]:[&_a]:leading-snug max-[640px]:[&_a]:py-3.5 max-[640px]:[&_a]:px-2 max-[640px]:[&_a]:gap-2">
      {services.map(({ id, name, icon: Icon }) => <li key={id}>
        <Link href={`/services#${id}`}>
          {id === "dentures" ? <DentureIcon />
            : id === "veneers" ? <Image src="/images/clinic/veneers-service-icon.webp" alt="" width={384} height={384}
                sizes="(max-width: 481px) 76px, (max-width: 1440px) min(8.5vw, 122px), 122px"
                className={`${serviceArtFrame} object-contain`} />
            : serviceArtwork[id] ? <span className={`${serviceArt} ${serviceArtwork[id]}`} aria-hidden="true" />
            : <span className="grid size-[62px] sm:size-[clamp(68px,8vw,96px)] place-items-center rounded-2xl bg-(--surface-tint) text-(--blue)">
                <Icon size={32} aria-hidden="true" />
              </span>}
          {name}
          <ArrowUpRight size={16} aria-hidden="true" className="absolute top-3 right-3 text-(--blue) opacity-0 motion-safe:transition-opacity group-hover:opacity-100 max-sm:hidden" />
        </Link>
      </li>)}
    </ul>
  </div>;
}
