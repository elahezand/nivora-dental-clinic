"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { galleryFigure } from "../ui/classes";
import { clinicRooms } from "./gallery";

const rooms = [
  { id: "reception", title: "Reception", src: "/images/clinic/reception-photoreal.webp",
    alt: "Marble reception desk, central hallway, and glass-fronted dental treatment room" },
  ...clinicRooms,
];

export function RoomGallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const index = selected ?? 0;
  const current = rooms[index];
  function move(step: number) {
    setSelected((index + step + rooms.length) % rooms.length);
  }

  return <>
    <nav aria-label="Jump to a room" className="mb-5 flex flex-wrap gap-2 text-sm font-semibold text-(--blue)">
      {rooms.map(room => <a key={room.id} href={`#${room.id}`} className="inline-flex min-h-11 items-center rounded-full border border-(--rule) bg-(--surface) px-4 motion-safe:transition-colors hover:bg-(--surface-tint)">{room.title}</a>)}
    </nav>
    <div className="grid gap-5 sm:grid-cols-2">
      {rooms.map(({ id, title, src, alt }, i) => <figure id={id} key={id}
        className={`${galleryFigure} relative scroll-mt-5 first:col-span-full target:ring-2 target:ring-(--blue) focus-within:ring-2 focus-within:ring-(--blue)`}>
        <div className="overflow-hidden">
          <div data-room={id} className="gallery-photo photo-lamps relative">
            <Image src={src} width={i ? 1536 : 1942} height={i ? 1024 : 809} alt={alt}
              sizes={i ? "(max-width: 639px) 92vw, (max-width: 1370px) 46vw, 622px" : "(max-width: 1370px) 92vw, 1260px"} />
          </div>
        </div>
        <figcaption>
          <button type="button" aria-haspopup="dialog" aria-label={`Enlarge ${title}`}
            className="flex w-full items-center justify-between font-semibold text-(--ink) after:absolute after:inset-0 hover:text-(--blue)"
            onClick={() => { setSelected(i); dialog.current?.showModal(); }}>
            {title}<Expand size={18} aria-hidden="true" />
          </button>
        </figcaption>
      </figure>)}
    </div>
    <dialog ref={dialog} onClose={() => setSelected(null)} aria-label="Clinic photos" className="m-auto w-[min(94vw,1440px)] max-h-[94dvh] overflow-hidden surface-card text-(--ink) backdrop:bg-[#061426ed] open:motion-safe:animate-settle"
      onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
      onKeyDown={e => {
        if (e.key === "ArrowRight") move(1);
        if (e.key === "ArrowLeft") move(-1);
      }}>
      <div className="flex items-center justify-between gap-2 p-2 pl-4 [&_button]:grid [&_button]:size-11 [&_button]:shrink-0 [&_button]:place-items-center [&_button]:rounded-full [&_button:hover]:bg-(--surface-tint)">
        <p aria-live="polite" aria-atomic="true" className="mr-auto text-sm font-semibold sm:text-lg">
          <span className="mr-3 block text-xs text-(--muted) sm:inline">{index + 1} / {rooms.length}</span>{current.title}
        </p>
        <button aria-label="Previous room" onClick={() => move(-1)}><ChevronLeft /></button>
        <button aria-label="Next room" onClick={() => move(1)}><ChevronRight /></button>
        <button aria-label="Close gallery" onClick={() => dialog.current?.close()}><X /></button>
      </div>
      {selected !== null && <div className="bg-[#061426]">
        <div data-room={current.id} className={`photo-lamps relative mx-auto ${index ? "max-w-[114dvh]" : "max-w-[182.44dvh]"}`}>
          <Image key={current.id} src={current.src} alt={current.alt} width={index ? 1536 : 1942} height={index ? 1024 : 809}
            sizes="(min-width: 1532px) 1440px, 94vw" className="block h-auto w-full" />
        </div>
      </div>}
    </dialog>
  </>;
}
