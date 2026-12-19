import Link from "next/link";
import { galleryFigure } from "../../components/ui/classes";
import type { Metadata } from "next";
import Image from "next/image";
import { Interior } from "../../components/layout/interior";
import { clinicRooms } from "../../components/clinic/gallery";

export const metadata: Metadata = { title: "Gallery" };

export default function GalleryPage() {
  return <Interior title="Clinic gallery" description="AI-generated concept images of the Nivora reception, treatment room, and dental imaging suite.">
    <nav aria-label="Jump to a room" className="mb-5 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-(--blue) [&_a:hover]:underline">
      <Link href="#reception">Reception</Link>
      {clinicRooms.map(({ id, title }) => <Link key={id} href={`#${id}`}>{title}</Link>)}
    </nav>
    <figure id="reception" className={galleryFigure}>
      <div className="overflow-hidden"><Image src="/images/clinic/reception-photoreal.png" width={1942} height={809} sizes="(max-width: 1370px) 92vw, 1260px" alt="Marble reception desk, central hallway, and glass-fronted dental treatment room" /></div>
      <figcaption>Reception</figcaption>
    </figure>
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-4 mt-4 [&_figure]:[scroll-margin-block-start:18px]">
      {clinicRooms.map(({ id, title, src, alt }) => <figure id={id} key={id} className={galleryFigure}>
        <div className="overflow-hidden"><Image src={src} width={1536} height={1024} sizes="(max-width: 669px) 92vw, (max-width: 1370px) 46vw, 622px" alt={alt} /></div>
        <figcaption>{title}</figcaption>
      </figure>)}
    </div>
  </Interior>;
}
