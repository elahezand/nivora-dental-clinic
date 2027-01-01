"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Visit } from "./visit";

const weekdays = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const clinicDate = new Intl.DateTimeFormat("sv-SE", { timeZone: "America/New_York" });
const monthLabel = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

export function VisitCalendar({ visit }: { visit: Visit | null }) {
  const today = new Date(clinicDate.format(new Date()) + "T00:00:00Z");
  const date = visit ? new Date(visit.day + " 12:00:00 UTC") : null;
  const target = date && Number.isFinite(date.getTime()) ? date : null;
  const anchor = target ?? today;
  const [offset, setOffset] = useState(0);
  const first = new Date(Date.UTC(anchor.getUTCFullYear(), anchor.getUTCMonth() + offset, 1));
  const days = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();
  const month = monthLabel.format(first);
  const confirmed = visit?.status === "confirmed";
  const isTodayMonth = month === monthLabel.format(today);
  const button = "grid size-10 place-items-center rounded-full hover:bg-white/15 focus-visible:outline-white";
  return <section aria-label="Visit calendar" className="grid min-w-0 content-center gap-3 bg-[#142e4a] px-3 py-5 text-white sm:px-6">
    <div className="flex items-center justify-between">
      <button className={button} aria-label="Previous month" onClick={() => setOffset(value => value - 1)}><ChevronLeft size={19} /></button>
      <h2 className="font-heading text-2xl font-semibold" aria-live="polite">{month}</h2>
      <button className={button} aria-label="Next month" onClick={() => setOffset(value => value + 1)}><ChevronRight size={19} /></button>
    </div>
    <div className="grid grid-cols-7 justify-items-center gap-y-1 text-sm tabular-nums">
      {weekdays.map(label => <span key={label} className="pb-1 text-xs font-semibold text-(--turquoise)">{label}</span>)}
      {Array.from({ length: days }, (_, index) => {
        const day = index + 1;
        const marked = target && !offset && day === target.getUTCDate();
        const current = isTodayMonth && day === today.getUTCDate();
        return <span key={day} style={day === 1 ? { gridColumnStart: first.getUTCDay() + 1 } : undefined}
          aria-current={current ? "date" : undefined}
          className={`relative grid aspect-square w-full max-w-10 place-items-center rounded-full ${marked
            ? "border-2 border-(--turquoise) bg-white/10 font-bold" : ""}`}>
          {day}{marked && <span className="sr-only">{confirmed ? " confirmed appointment" : " requested visit"}</span>}
          {current && <span aria-hidden className="absolute bottom-1 size-1 rounded-full bg-white" />}
        </span>;
      })}
    </div>
    <div className="flex min-h-10 flex-wrap items-center justify-center gap-x-4 border-t border-white/20 pt-2 text-xs">
      {offset !== 0 ? <button className="min-h-10 font-semibold text-(--turquoise) underline" onClick={() => setOffset(0)}>
        {target ? "Back to visit date" : "Back to today"}
      </button> : <>
        {isTodayMonth && <span className="flex items-center gap-2"><span className="size-1 rounded-full bg-white" />Today</span>}
        {target && <span className="flex items-center gap-2"><span className="size-3 rounded-full border-2 border-(--turquoise)" />{confirmed ? "Confirmed visit" : "Requested date"}</span>}
      </>}
    </div>
  </section>;
}
