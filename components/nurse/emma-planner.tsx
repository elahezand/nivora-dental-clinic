"use client";

import { useId, useRef, useState } from "react";
import { ArrowRight, CalendarDays, RefreshCw, X } from "lucide-react";
import Link from "next/link";
import { services } from "../clinic/services";
import { times, upcomingDays } from "../clinic/visit";

const periods = ["Morning", "Afternoon"] as const;

export function EmmaPlanner({ service = "general" }: { service?: string }) {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const [care, setCare] = useState(service);
  const [period, setPeriod] = useState<typeof periods[number]>("Morning");
  const [days, setDays] = useState<string[]>([]);
  const [index, setIndex] = useState(0);
  const slots = times.filter(time => time.endsWith(period === "Morning" ? "am" : "pm"));
  const day = days[index];
  const time = slots[index % slots.length];
  const selected = services.find(item => item.id === care);

  return <>
    <button type="button" aria-haspopup="dialog" onClick={() => {
      setDays(upcomingDays());
      setIndex(0);
      dialog.current?.showModal();
    }} className="action-primary max-[401px]:px-3 max-[401px]:text-xs">
      Plan with Emma <ArrowRight size={15} aria-hidden="true" className="max-[401px]:hidden" />
    </button>
    <dialog ref={dialog} aria-labelledby={id + "-title"} aria-describedby={id + "-note"}
      className="m-auto max-h-[90dvh] w-[min(92vw,32rem)] overflow-y-auto overscroll-contain surface-card text-left text-(--ink) backdrop:bg-[#061426b8] open:motion-safe:animate-settle">
      <div className="flex items-center gap-4 px-5 py-4 text-white [background:var(--home-blue-gradient)] sm:px-7">
        <h2 id={id + "-title"} className="mr-auto font-heading text-2xl font-semibold">Plan with Emma</h2>
        <button type="button" aria-label="Close planner" className="grid size-11 place-items-center rounded-full bg-white/10 hover:bg-white/20 focus-visible:outline-white" onClick={() => dialog.current?.close()}><X size={20} /></button>
      </div>
      <div className="grid gap-5 p-5 text-sm sm:p-7">
        <div>
          <label htmlFor={id + "-care"} className="block text-base font-semibold">What would you like to talk about?</label>
          <select id={id + "-care"} value={care} onChange={event => { setCare(event.target.value); setIndex(0); }}
            className="my-2 min-h-12 w-full rounded-xl border border-(--rule) bg-(--surface) px-3 text-base">
            {services.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
          </select>
          <p className="leading-relaxed text-(--muted)">{selected?.description}</p>
        </div>
        <fieldset>
          <legend className="mb-2 text-base font-semibold">When works best for you?</legend>
          <div className="grid grid-cols-2 gap-2">
            {periods.map(label => <button type="button" key={label} aria-pressed={label === period}
              onClick={() => { setPeriod(label); setIndex(0); }}
              className="min-h-11 rounded-xl border border-(--rule) font-semibold aria-pressed:border-(--blue) aria-pressed:bg-(--section-tint) aria-pressed:text-(--blue)">
              {label}
            </button>)}
          </div>
        </fieldset>
        {day && <div className="rounded-xl bg-(--section-tint) px-4 pt-4 pb-1">
          <p className="flex items-center gap-2 font-semibold"><CalendarDays size={18} aria-hidden="true" />Emma’s suggestion</p>
          <p aria-live="polite" className="mt-2 text-base">{day} · {time} ET</p>
          <button type="button" className="inline-flex min-h-11 items-center gap-2 font-semibold text-(--blue) hover:underline"
            onClick={() => setIndex(i => (i + 1) % days.length)}>
            <RefreshCw size={15} aria-hidden="true" /> Try another day
          </button>
        </div>}
        <p id={id + "-note"} className="text-(--muted)">These are sample times. You can change them before saving your demo.</p>
        {day && <Link href={{ pathname: "/book", query: { service: care, day, time } }} prefetch={false}
          onClick={() => dialog.current?.close()}
          className="action-primary min-h-12">
          Review demo visit <ArrowRight size={17} aria-hidden="true" />
        </Link>}
      </div>
    </dialog>
  </>;
}
