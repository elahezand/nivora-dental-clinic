import { RoomGallery } from "../../components/clinic/room-gallery";
import type { Metadata } from "next";
import { Interior } from "../../components/layout/interior";

export const metadata: Metadata = { title: "Gallery" };

export default function GalleryPage() {
  return <Interior title="Clinic gallery" description="Select an image to enlarge it. The gallery shows concept views of Nivora.">
    <RoomGallery />
  </Interior>;
}
