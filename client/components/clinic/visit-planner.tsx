"use client";

import { interiorLink, visitConfirmation } from "../ui/classes";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CalendarDays, Clock, Stethoscope, UserRound, CheckCircle2 } from "lucide-react";
import { sampleDoctors } from "./doctors";
import { EmmaApproval } from "./emma-approval";
import { readVisit, times, upcomingDays, type Visit } from "./visit";

const key = "nivora.demo.visit";

function useDemoVisit() {
  const [visit, setVisit] = useState<Visit | null>(null);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    try {
      setVisit(readVisit(sessionStorage.getItem(key)));
    } catch {
      setError("This tab could not load the demo visit. Check your browser storage settings.");
    }
    setReady(true);
  }, []);

  function save(next: Visit | null) {
    try {
      if (next) sessionStorage.setItem(key, JSON.stringify(next));
      else sessionStorage.removeItem(key);
      setVisit(next);
      setError("");
      return true;
    } catch {
      setError("Changes could not be saved. Allow browser storage and try again.");
      return false;
    }
  }
  return { visit, ready, error, save };
}

function Summary({ visit }: { visit: Visit }) {
  const rows = [
    { icon: Stethoscope, label: "Service", value: visit.service },
    { icon: UserRound, label: "Dentist", value: visit.doctor },
    { icon: CalendarDays, label: "Date", value: visit.day },
    { icon: Clock, label: "Clinic time (ET)", value: visit.time },
  ];
  return <dl className="my-5 grid gap-4">
    {rows.map(({ icon: Icon, label, value }) => <div key={label} className="grid grid-cols-[auto_1fr] gap-x-3">
      <Icon aria-hidden="true" size={19} className="row-span-2 mt-1 opacity-80" />
      <dt className="text-sm opacity-80">{label}</dt>
      <dd key={value} className="font-semibold motion-safe:animate-settle">{value || "Not selected"}</dd>
    </div>)}
  </dl>;
}

type PlannerProps = {
  initialService: string;
  suggestedDay?: string;
  suggestedTime?: string;
  initialDoctor: string;
  options: { id: string; name: string; previousName?: string }[];
};

const selectStyle = "field-control";

export function VisitPlanner(props: PlannerProps) {
  const { visit, ready, error, save } = useDemoVisit();
  const [confirmed, setConfirmed] = useState(false);
  const confirmation = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (!confirmed) return;
    confirmation.current?.focus();
    confirmation.current?.scrollIntoView?.({ block: "start", behavior: "smooth" });
  }, [confirmed]);
  if (!ready) return <div role="status" className="mx-auto grid min-h-96 max-w-260 place-items-center surface-card text-(--muted)">Loading visit options…</div>;
  if (confirmed && visit) return <div className={visitConfirmation} role="status">
    <CheckCircle2 className="motion-safe:animate-confirm" aria-hidden="true" size={32} />
    <h2 ref={confirmation} tabIndex={-1} className="scroll-mt-[calc(var(--nav-height)+1rem)]">Demo visit saved</h2>
    <p className="mt-2 text-(--muted)">No real appointment was booked. You can edit this demo in the portal until you close this tab.</p>
    <div className="my-6">
      <EmmaApproval visit={visit} />
    </div>
    <Link className="action-primary" href="/portal">Manage visit in patient portal &rarr;</Link>
  </div>;
  return <VisitForm {...props} visit={visit} error={error} onSave={next => setConfirmed(save(next))} />;
}

function VisitForm({ options, initialDoctor, initialService, suggestedDay, suggestedTime, visit, error, onSave }: PlannerProps & {
  visit: Visit | null;
  error: string;
  onSave: (next: Visit) => void;
}) {
  const [days] = useState(upcomingDays);
  const storedOption = visit && options.find(option => option.name === visit.service || option.previousName === visit.service);
  const [service, setService] = useState(initialService || storedOption?.id || "");
  const [doctor, setDoctor] = useState(initialDoctor || visit?.doctor || "");
  const suggested = suggestedDay && suggestedTime && days.includes(suggestedDay) && times.includes(suggestedTime);
  const [day, setDay] = useState(suggested ? suggestedDay : visit && days.includes(visit.day) ? visit.day : "");
  const [time, setTime] = useState(suggested ? suggestedTime : day ? visit?.time || "" : "");
  const draft = { service: options.find(o => o.id === service)?.name || "", doctor, day, time };

  const completed = Object.values(draft).filter(Boolean).length;
  return <form className="mx-auto grid max-w-260 overflow-hidden surface-card md:grid-cols-[3fr_2fr]"
    onSubmit={event => {
      event.preventDefault();
      onSave(draft);
    }}>
    <div className="grid min-w-0 gap-5 p-5 sm:p-9 [&_label]:min-w-0">
      <div>
        <div className="mb-2 flex items-center justify-between gap-3">
          <h2 className="text-xl font-semibold tracking-tight">Visit details</h2>
          <span role="status" className="text-sm text-(--muted)">{completed === 4 ? "Ready to review" : completed + " of 4 selected"}</span>
        </div>
        <div aria-hidden="true" className="flex gap-1.5">
          {[1, 2, 3, 4].map(step => <span key={step} className={step <= completed ? "h-1 flex-1 rounded-full bg-(--blue)" : "h-1 flex-1 rounded-full bg-(--rule)"} />)}
        </div>
      </div>
      {suggested && day === suggestedDay && time === suggestedTime &&
        <p className="text-sm text-(--muted)">I’ve filled in your sample time. Feel free to change it. — Emma</p>}
      {visit && <details className="rounded-xl bg-(--section-tint) px-4 py-3">
        <summary className="cursor-pointer font-semibold">Current demo visit</summary>
        <Summary visit={visit} />
      </details>}
      <label className="font-semibold"><span aria-hidden="true" className="mb-1 block text-xs font-bold tracking-[.12em] text-(--blue) uppercase">Step 1</span>Type of care
        <select required className={selectStyle} name="service" value={service} onChange={e => setService(e.target.value)}>
          <option value="">Choose a service</option>
          {options.map(({ id, name }) => <option value={id} key={id}>{name}</option>)}
        </select>
      </label>
      <label className="font-semibold"><span aria-hidden="true" className="mb-1 block text-xs font-bold tracking-[.12em] text-(--blue) uppercase">Step 2</span>Dentist
        <select required className={selectStyle} name="doctor" value={doctor} onChange={e => setDoctor(e.target.value)}>
          <option value="">Choose a dentist</option>
          {sampleDoctors.map(({ name, role }) => <option key={name} value={name}>{name} &middot; {role}</option>)}
        </select>
      </label>
      <label className="font-semibold"><span aria-hidden="true" className="mb-1 block text-xs font-bold tracking-[.12em] text-(--blue) uppercase">Step 3</span>Visit date
        <select required className={selectStyle} name="day" value={day} onChange={e => setDay(e.target.value)}>
          <option value="">Choose a weekday</option>
          {days.map(date => <option key={date}>{date}</option>)}
        </select>
      </label>
      <fieldset className="min-w-0">
        <legend className="mb-2 font-semibold"><span aria-hidden="true" className="mb-1 block text-xs font-bold tracking-[.12em] text-(--blue) uppercase">Step 4</span>Time at the clinic (ET)</legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {times.map(slot => <label key={slot} className="relative cursor-pointer">
            <input className="peer sr-only" type="radio" name="time" required value={slot}
              checked={time === slot} onChange={() => setTime(slot)} />
            <span className="block motion-safe:transition-[background-color,color,translate] motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 rounded-xl border border-(--rule) py-3 text-center text-sm font-semibold hover:border-(--blue)
              peer-checked:border-(--primary-action) peer-checked:bg-(--primary-action) peer-checked:text-white
              peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-(--blue)">{slot}</span>
          </label>)}
        </div>
      </fieldset>
      <button className="action-primary w-full md:hidden" disabled={completed < 4}>
        {visit ? "Replace demo visit" : "Book demo visit"}
      </button>
    </div>
    <aside className="flex flex-col p-6 text-white [background:var(--home-blue-gradient)] sm:p-9">
      <h2 className="text-2xl font-semibold tracking-tight">Your visit</h2>
      <Summary visit={draft} />
      <div className="mt-auto border-t border-white/25 pt-5">
        <p className="mb-4 text-sm leading-relaxed text-[#def6f1]">
          {visit ? "Saving replaces your current demo visit in this tab." : "This demo saves your choices in this tab only."}
        </p>
        <button className="motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95 hidden w-full rounded-xl bg-white px-3 py-3 font-bold text-(--home-navy) hover:bg-[#e5f1ed] focus-visible:outline-white md:block">
          {visit ? "Replace demo visit" : "Book demo visit"}
        </button>
        {error && <p role="alert" className="mt-3">{error}</p>}
      </div>
    </aside>
  </form>;
}

export function DemoPortal() {
  const { visit, ready, error, save } = useDemoVisit();
  const [cancelled, setCancelled] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  function closePrompt() {
    setConfirming(false);
    title.current?.focus();
  }
  return <div className="mx-auto grid max-w-240 items-start gap-6 md:grid-cols-[3fr_2fr]">
    <section className="surface-card p-6 sm:p-8">
      <CalendarDays className="mb-4 text-(--blue)" aria-hidden="true" size={30} />
      <div aria-live="polite">
        <h2 ref={title} tabIndex={-1} className="mb-5 text-2xl font-semibold tracking-tight">
          {!ready ? "Loading..." : visit ? "Your demo visit" : cancelled ? "Demo visit cancelled" : "No demo visit booked"}
        </h2>
        {visit && <Summary visit={visit} />}
        {error && <p role="alert">{error}</p>}
      </div>
      {ready && (confirming && visit ? <div className="motion-safe:animate-settle border-t border-(--rule) pt-4">
        <p className="mb-3 font-semibold">Remove this demo visit from this tab?</p>
        <div className="flex flex-wrap items-center gap-4">
          <button autoFocus className="action-primary" onClick={closePrompt}>Keep visit</button>
          <button className="min-h-11 font-semibold text-(--blue) underline" onClick={() => {
            if (save(null)) {
              setCancelled(true);
              closePrompt();
            }
          }}>Confirm cancellation</button>
        </div>
      </div> : <div className="flex flex-wrap items-center gap-4">
        <Link className="action-primary" href="/book">{visit ? "Reschedule" : "Book a demo visit"} &rarr;</Link>
        {visit && <button className="min-h-11 text-(--muted) underline" onClick={() => setConfirming(true)}>Cancel demo visit</button>}
      </div>)}
    </section>
    <section className="surface-card bg-(--section-tint) p-6 sm:p-8">
      <h2 className="text-xl font-semibold">Sample history</h2>
      <p className="mt-5 flex items-center gap-2 text-sm text-(--blue)"><CheckCircle2 size={17} /> Completed</p>
      <p className="mt-2 font-semibold">Routine checkup</p>
      <p className="mt-1 text-(--muted)">May 6, 2025<br />Dr. Sara Ellis</p>
      <Link className={interiorLink + " mt-5"} href="/doctors">Meet the dentists &rarr;</Link>
    </section>
  </div>;
}
