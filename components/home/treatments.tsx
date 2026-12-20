import Link from "next/link";
import { services } from "../clinic/services";

export function Treatments() {
  return <section id="treatments" className="min-w-0 scroll-mt-[15px] [&_.treatment-list]:w-[calc(100%_-_2_*_clamp(18px,6.5vw,112px))]" aria-labelledby="treatments-title">
    <h2 id="treatments-title" className="sr-only">Our treatments</h2>
    <ul className="treatment-list text-white [--blue:var(--turquoise)] [--control-surface:#ffffff1c] grid grid-cols-[repeat(5,minmax(0,max-content))] justify-center gap-1 w-full py-3.5 px-[3%]
      shadow-[0_10px_26px_#081b342b] [border-block:1px_solid_#b3d9ff55]
      [background:var(--home-blue-gradient)]
      max-[621px]:grid-cols-2 max-[621px]:gap-1.5 max-[621px]:py-3 max-[621px]:px-[7px] [&_a]:flex
      [&_a]:items-center [&_a]:justify-center [&_a]:gap-[clamp(7px,1vw,15px)] [&_a]:h-full [&_a]:p-2
      [&_a]:rounded-[10px_19px_10px_15px] [&_a]:text-[length:clamp(13px,1.15vw,18px)] [&_a]:font-[650]
      [&_a]:leading-[1.2] [&_a:hover]:bg-(--control-surface) [&_a:hover]:text-(--blue)
      [&_a:focus-visible]:bg-(--control-surface) [&_a:focus-visible]:text-(--blue)
      max-[621px]:[&_a]:justify-start">{services.map(({ id, name, icon: Icon }) =>
      <li key={id}>
        <Link href={`/services#${id}`}>
          <span className="grid place-items-center shrink-0 w-[clamp(30px,3.8vw,54px)] aspect-square rounded-[34%_50%_40%_50%]
            text-(--blue) bg-(--control-surface) [&_svg]:w-[58%] [&_svg]:h-auto"><Icon size={25} aria-hidden="true" /></span>
          <span className="min-w-0 [overflow-wrap:anywhere] capitalize">{name}</span>
        </Link>
      </li>
    )}</ul>
  </section>;
}
