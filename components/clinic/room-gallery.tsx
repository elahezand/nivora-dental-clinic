"use client";

import Image from "next/image";
import { useRef, useState, useSyncExternalStore } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { clinicRooms } from "./gallery";

const rooms = [
  { id: "reception", title: "Reception", src: "/images/clinic/reception-photoreal.webp",
    alt: "Marble reception desk, central hallway, and glass-fronted dental treatment room" },
  ...clinicRooms,
];

function subscribeToRoomChange(listener: () => void) {
  window.addEventListener("hashchange", listener);
  return () => window.removeEventListener("hashchange", listener);
}

function getRoomIndex() {
  return Math.max(0, rooms.findIndex(room => `#${room.id}` === window.location.hash));
}

export function RoomGallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const previewIndex = useSyncExternalStore(subscribeToRoomChange, getRoomIndex, () => 0);
  const preview = rooms[previewIndex];
  const index = selected ?? previewIndex;
  const current = rooms[index];
  function move(step: number) {
    setSelected((index + step + rooms.length) % rooms.length);
  }

  return <>
    <div className="relative grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_230px] lg:gap-6">
      {rooms.map(room => <span key={room.id} id={room.id} className="pointer-events-none absolute top-0 scroll-mt-4" aria-hidden="true" />)}
      <nav aria-label="Choose a room" className="grid grid-cols-3 gap-2 lg:col-start-2 lg:row-start-1 lg:grid-cols-1 lg:gap-3">
        {rooms.map((room, roomIndex) => <a key={room.id} href={`#${room.id}`}
          aria-current={previewIndex === roomIndex ? "true" : undefined}
          className="grid min-w-0 content-start gap-2 rounded-xl border border-transparent p-1.5 text-xs leading-tight font-semibold text-(--muted)
            hover:text-(--blue) aria-[current=true]:border-(--rule) aria-[current=true]:bg-(--surface-tint) aria-[current=true]:text-(--ink)
            sm:text-sm lg:grid-cols-[84px_minmax(0,1fr)] lg:items-center lg:gap-3 lg:p-2">
          <div className="relative aspect-[3/2] overflow-hidden rounded-md">
            <Image src={room.src} fill alt="" loading="eager" sizes="(min-width: 1024px) 84px, 30vw" className="object-cover" />
          </div>
          <span>{room.title}</span>
        </a>)}
      </nav>
      <figure className="relative overflow-hidden rounded-[24px] border border-(--rule) bg-(--surface) focus-within:ring-2 focus-within:ring-(--blue) lg:col-start-1 lg:row-start-1">
        <div className={`grid max-h-[60svh] w-full grid-cols-[minmax(0,1fr)] place-items-center overflow-hidden bg-(--surface-soft) [container-type:size] ${previewIndex ? "aspect-[3/2]" : "aspect-[1942/809]"}`}>
          <div data-room={preview.id} className={`photo-lamps relative ${previewIndex ? "w-[min(100cqw,150cqh)]" : "w-[min(100cqw,240.05cqh)]"}`}>
            <Image key={preview.id} src={preview.src} width={previewIndex ? 1536 : 1942} height={previewIndex ? 1024 : 809} alt={preview.alt} loading="eager"
              sizes="(min-width: 1370px) 1008px, (min-width: 1024px) 72vw, 92vw" className="block h-auto w-full" />
          </div>
        </div>
        <figcaption className="border-t border-(--rule)">
          <button type="button" aria-haspopup="dialog" aria-label={`Enlarge ${preview.title}`}
            className="flex w-full items-center justify-between gap-4 px-4 py-4 font-heading text-lg font-semibold text-(--ink) after:absolute after:inset-0 hover:text-(--blue) sm:px-6 sm:text-2xl"
            onClick={() => { setSelected(previewIndex); dialog.current?.showModal(); }}>
            {preview.title}<Expand size={18} className="shrink-0 text-(--blue)" aria-hidden="true" />
          </button>
        </figcaption>
      </figure>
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
