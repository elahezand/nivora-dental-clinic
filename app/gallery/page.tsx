import type { Metadata } from "next";
import Image from "next/image";
import { Interior } from "../../components/layout/interior";
import { clinicRooms } from "../../components/clinic/gallery";

export const metadata: Metadata = { title: "Gallery" };

export default function GalleryPage() {
  return <Interior title="Clinic gallery" description="AI-generated concept images of the Nivora reception, treatment room, and dental imaging suite.">
    <figure className="interior-figure">
      <Image src="/images/clinic/reception-photoreal.png" width={1942} height={809} sizes="(max-width: 1370px) 92vw, 1260px" alt="Marble reception desk, central hallway, and glass-fronted dental treatment room" />
      <figcaption>Reception</figcaption>
    </figure>
    <div className="clinic-gallery-rooms">
      {clinicRooms.map(({ id, title, src, alt }) => <figure id={id} key={id} className="interior-figure">
        <Image src={src} width={1536} height={1024} sizes="(max-width: 669px) 92vw, (max-width: 1370px) 46vw, 622px" alt={alt} />
        <figcaption>{title}</figcaption>
      </figure>)}
    </div>
  </Interior>;
}
