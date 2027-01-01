"use client";

import { PatientNav, PatientSections, type PatientSection } from "./patient-sections";
import { SignOutButton } from "./sign-out-button";
import { VisitCalendar } from "./visit-calendar";

import { visitConfirmation } from "../ui/classes";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Bell, CalendarDays, ChevronDown, Clock, Stethoscope, UserRound, CheckCircle2 } from "lucide-react";
import { sampleDoctors } from "./doctors";
import { EmmaApproval } from "./emma-approval";
import { times, upcomingDays, type Visit } from "./visit";

import { useVisit } from "../../services/visit.service";

function Summary({ visit, compact = false }: { visit: Visit; compact?: boolean }) {
  const rows = [
    { icon: Stethoscope, label: "Service", value: visit.service },
    { icon: UserRound, label: "Dentist", value: visit.doctor },
    ...(!compact ? [
      { icon: CalendarDays, label: "Date", value: visit.day },
      { icon: Clock, label: "Clinic time (ET)", value: visit.time },
    ] : []),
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
  const { visit, ready, error, save, pending, loadFailed } = useVisit();
  const [confirmed, setConfirmed] = useState(false);
  const confirmation = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (!confirmed) return;
    confirmation.current?.focus();
    confirmation.current?.scrollIntoView?.({ block: "start", behavior: "smooth" });
  }, [confirmed]);
  if (loadFailed) return <p className="text-center" role="alert">{error} <button className="underline" onClick={() => location.reload()}>Try again</button></p>;
  if (!ready) return <div role="status" className="mx-auto grid min-h-96 max-w-260 place-items-center surface-card text-(--muted)">Loading visit options…</div>;
  if (confirmed && visit) return <div className={visitConfirmation} role="status">
    <CheckCircle2 className="motion-safe:animate-confirm" aria-hidden="true" size={32} />
    <h2 ref={confirmation} tabIndex={-1} className="scroll-mt-[calc(var(--nav-height)+1rem)]">Visit request saved</h2>
    <p className="mt-2 text-(--muted)">Your request is saved to your account. The appointment is not confirmed yet.</p>
    <div className="my-6">
      <EmmaApproval visit={visit} includeSchedule />
    </div>
    <Link className="action-primary" href="/portal">Manage visit in patient portal &rarr;</Link>
  </div>;
  return <VisitForm {...props} visit={visit} error={error} pending={pending} onSave={async next => setConfirmed(await save(next))} />;
}

function VisitForm({ options, initialDoctor, initialService, suggestedDay, suggestedTime, visit, error, pending, onSave }: PlannerProps & {
  visit: Visit | null;
  error: string;
  pending: boolean;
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
        <p className="text-sm text-(--muted)">You can change your suggested time below.</p>}
      {visit && <details className="rounded-xl bg-(--section-tint) px-4 py-3">
        <summary className="cursor-pointer font-semibold">Current request</summary>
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
    </div>
    <aside className="flex flex-col p-6 text-white bg-(--home-navy) sm:p-9">
      <h2 className="text-2xl font-semibold tracking-tight">Your visit</h2>
      <Summary visit={draft} />
      <div className="mt-auto border-t border-white/25 pt-5">
        <p className="mb-4 text-sm leading-relaxed text-[#def6f1]">
          {visit ? "Saving updates the request in your account." : "Your preferred time is subject to confirmation."}
        </p>
        <button disabled={pending || completed < 4} aria-busy={pending} className="min-h-11 w-full rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-(--home-navy) enabled:hover:bg-[#e5f1ed] motion-safe:transition-colors focus-visible:outline-white">
          {pending ? "Saving…" : visit ? "Update request" : "Request a visit"}
        </button>
        {error && <p role="alert" className="mt-3">{error}</p>}
      </div>
    </aside>
  </form>;
}

export function PatientPortal({ section = "overview" }: { section?: PatientSection }) {
  const state = useVisit();
  const [hideSample, setHideSample] = useState(false);
  if (process.env.NODE_ENV === "development" && section !== "details" && !hideSample && state.ready && !state.loadFailed && !state.visit) {
    return <VisitPreview initialSection={section} onDismiss={() => setHideSample(true)} />;
  }
  return <PortalView initialSection={section} {...state} save={async visit => {
    if (!visit) setHideSample(true);
    return state.save(visit);
  }} />;
}

export function VisitPreview({ onDismiss, initialSection }: { onDismiss?: () => void; initialSection?: PatientSection }) {
  const [sample] = useState<Visit>(() => ({
    service: "Dental implants", doctor: "Dr. Sara Ellis", day: upcomingDays()[3], time: "10:30 am",
  }));
  const [visit, setVisit] = useState<Visit | null>(sample);
  return <PortalView initialSection={initialSection} visit={visit} ready error="" pending={false} loadFailed={false}
    preview onDismiss={onDismiss} onReset={() => setVisit(sample)}
    save={async next => { setVisit(next); return true; }} />;
}

function PortalView({ initialSection = "overview", visit, ready, error, save, pending, loadFailed, preview, onReset, onDismiss }:
  ReturnType<typeof useVisit> & { initialSection?: PatientSection; preview?: boolean; onReset?: () => void; onDismiss?: () => void }) {
  const [sampleSection, setSampleSection] = useState(initialSection);
  const section = preview ? sampleSection : initialSection;
  const [read, setRead] = useState(false);
  const [profile, setProfile] = useState(() => preview
    ? { name: "Alex Morgan", email: "alex@example.com" }
    : { name: "", email: "" });
  const initials = profile.name.split(/\s+/).slice(0, 2).map(word => word[0]).join("").toUpperCase();
  const unread = Boolean(visit && !read);
  const confirmedVisit = visit?.status === "confirmed";
  const changeSection = (next: PatientSection) => {
    setConfirming(false);
    setSampleSection(next);
  };
  const [cancelled, setCancelled] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  function closePrompt() {
    setConfirming(false);
    title.current?.focus();
  }
  const controls = <>
        {error && <p className="mt-3" role="alert">{error}</p>}
        {loadFailed && <button className="action-secondary mt-5" onClick={() => location.reload()}>Try again</button>}
        {ready && !loadFailed && (confirming && visit ? <div className="mt-5 motion-safe:animate-settle">
          <p className="mb-3 font-semibold">Cancel your visit request?</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <button autoFocus className="action-primary" disabled={pending} onClick={closePrompt}>Keep visit</button>
            <button className="min-h-11 font-semibold text-(--blue) underline" disabled={pending} onClick={async () => {
              if (await save(null)) {
                setCancelled(true);
                closePrompt();
              }
            }}>Confirm cancellation</button>
          </div>
        </div> : <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 md:mt-6">
          {preview ? <button className="action-primary" onClick={() => visit
            ? void save({ ...visit, time: visit.time === "10:30 am" ? "2:00 pm" : "10:30 am" })
            : onReset?.()}>{visit ? "Reschedule" : "Reset preview"} <ArrowRight size={17} aria-hidden /></button>
            : <Link className="action-primary" href="/book">{visit ? "Reschedule" : "Request a visit"} <ArrowRight size={17} aria-hidden /></Link>}
          {visit && <button className="min-h-11 text-sm font-semibold text-(--muted) underline underline-offset-4" onClick={() => setConfirming(true)}>Cancel request</button>}
        </div>)}
  </>;
  return <section aria-labelledby="portal-title" className="mx-auto grid min-h-dvh w-full min-w-0 content-start gap-5 px-[max(14px,4vw)] pt-3 pb-8 md:gap-7 md:pt-5 lg:w-[86%] lg:max-w-[1440px] lg:px-0">
    <div className="flex items-center justify-between gap-3">
      <Link href="/" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-(--blue) hover:underline">
        <ArrowLeft size={17} aria-hidden /> Back to home
      </Link>
      {(!preview || onDismiss) && <SignOutButton />}
    </div>
    <header className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 sm:gap-x-5">
      <span aria-hidden className="grid size-12 place-items-center rounded-full bg-(--home-navy) font-heading text-xl text-(--turquoise) sm:size-16 sm:text-2xl">
        {initials || <UserRound size={24} />}
      </span>
      <div>
        <p className="text-xs font-semibold tracking-wider text-(--blue) uppercase">{profile.name ? "Patient portal" : "Welcome"}</p>
        <h1 id="portal-title" className="font-heading text-[clamp(25px,4vw,44px)] leading-tight font-semibold tracking-tight wrap-anywhere">{profile.name || "Patient portal"}</h1>
      </div>
      <div className="flex items-center gap-4">
        {preview ? <button className="relative grid size-12 place-items-center rounded-full border border-(--rule) bg-(--warm-tint) text-(--blue)"
          aria-label={unread ? "Open notifications, 1 unread" : "Open notifications"} onClick={() => changeSection("notifications")}>
          <Bell size={21} aria-hidden />
          {unread && <span aria-hidden className="absolute -top-1 -right-1 grid size-5 place-items-center rounded-full bg-(--primary-action) text-xs font-bold text-white">1</span>}
        </button> : <Link href="/dashboard/notifications" aria-label="Open notifications" className="relative grid size-12 place-items-center rounded-full border border-(--rule) bg-(--warm-tint) text-(--blue)">
          <Bell size={21} aria-hidden />
          {visit && <span className="absolute top-1 right-1 size-2.5 rounded-full bg-(--primary-action)" />}
        </Link>}
      </div>
    </header>
    {preview && <div className="flex flex-wrap items-center gap-x-3 rounded-xl bg-(--surface-tint) px-4 py-2 text-sm">
      <strong>Sample visit</strong> Fictional details · Changes are temporary.
      {onDismiss && <button className="min-h-11 font-semibold underline sm:ml-auto" onClick={onDismiss}>Hide sample</button>}
    </div>}
    <PatientNav section={section} change={preview ? changeSection : undefined} unread={unread} />
    {section === "overview" && visit && ready && !loadFailed && <div role="status" className="flex items-center gap-3 rounded-2xl border border-(--rule) bg-(--surface-tint) px-4 py-3 text-sm">
      <Bell size={19} className="shrink-0 text-(--blue)" aria-hidden />
      <p><strong>{confirmedVisit ? "Appointment confirmed" : "Visit requested"}</strong> · {visit.day} at {visit.time} ET. {confirmedVisit ? "Your visit is on the calendar." : "Waiting for the clinic to confirm."}</p>
    </div>}
    {section === "appointments" && <section aria-labelledby="appointments-title" className="grid gap-4">
      <h2 id="appointments-title" ref={title} tabIndex={-1} className="font-heading text-3xl font-semibold">Current appointments</h2>
      {visit && ready && !loadFailed ? <details className="group rounded-2xl border border-(--rule) bg-(--surface)">
        <summary className="grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_auto] items-center gap-3 p-5 sm:grid-cols-[1fr_1fr_auto_auto] sm:gap-6 sm:p-6 [&::-webkit-details-marker]:hidden">
          <span className="grid gap-1">
            <strong>{visit.day}</strong>
            <span className="text-sm text-(--muted)">{visit.time} ET</span>
          </span>
          <span className="grid gap-1 max-sm:col-start-1">
            <strong>{visit.service}</strong>
            <span className="text-sm text-(--muted)">{visit.doctor}</span>
          </span>
          <span className="justify-self-start rounded-full bg-(--surface-tint) px-3 py-1.5 text-sm font-semibold text-(--blue) max-sm:col-start-1">
            {confirmedVisit ? "Confirmed" : "Pending confirmation"}
          </span>
          <ChevronDown aria-hidden className="motion-safe:transition-transform group-open:rotate-180 max-sm:col-start-2 max-sm:row-start-1" />
        </summary>
        <div className="border-t border-(--rule) p-5 sm:p-6">
          <p className="text-sm text-(--muted)">{confirmedVisit ? "Your appointment is confirmed." : "The clinic still needs to confirm your preferred time."}</p>
          {controls}
        </div>
      </details> : <div className="rounded-2xl border border-(--rule) p-6">
        <p role="status">{loadFailed ? "Unable to load your visit" : !ready ? "Loading your visit…" : cancelled ? "Request cancelled" : "No current appointments"}</p>
        {controls}
      </div>}
    </section>}
    {section === "overview" && <div className="grid overflow-hidden rounded-[26px] border border-(--bubble-border) bg-(--warm-tint) motion-safe:animate-rise md:grid-cols-[42%_1fr]">
      <VisitCalendar key={visit?.day} visit={visit} />
      <div className="grid min-w-0 content-center border-(--bubble-border) p-5 sm:p-9 lg:p-12">
        {visit && ready && !loadFailed && <span className="mb-3 inline-flex items-center gap-2 justify-self-start rounded-full border border-(--bubble-border) bg-(--surface) px-3 py-1 text-xs font-semibold text-(--ink)">
          <Clock size={14} aria-hidden /> {confirmedVisit ? "Confirmed" : "Pending confirmation"}
        </span>}
        <h2 aria-live="polite" ref={title} tabIndex={-1} className="font-heading text-[clamp(26px,3vw,36px)] leading-tight font-semibold tracking-tight">
          {loadFailed ? "Unable to load your visit" : !ready ? "Loading your visit…" : visit ? confirmedVisit ? "Your appointment" : "Your visit request" : cancelled ? "Request cancelled" : "No visit requested"}
        </h2>
        {ready && !loadFailed && <>
          {visit && <div className="min-[360px]:[&_dl]:grid-cols-2 [&_dd]:break-words [&_dl>div]:min-w-0 max-sm:[&_dl]:my-3 max-sm:[&_dl]:gap-3 max-sm:[&_dd]:text-sm max-sm:[&_dt]:text-xs max-sm:[&_svg]:size-4 [&_svg]:text-(--blue)"><Summary visit={visit} compact /></div>}
          <p className="mt-2 max-w-[42ch] text-sm leading-relaxed sm:text-base text-(--muted)">
            {visit ? confirmedVisit ? "Your visit is confirmed. All times are shown in Eastern Time." : "Your preferred time is awaiting confirmation. Please wait for the clinic to confirm before you travel." : "Choose a dentist and a time that works for you. You can update your request here."}
          </p>
        </>}
        {controls}
      </div>
    </div>}
    <PatientSections section={section} visit={visit} preview={Boolean(preview)} change={setSampleSection}
      read={read} markRead={() => setRead(true)} profile={profile} setProfile={setProfile} />
  </section>;
}
