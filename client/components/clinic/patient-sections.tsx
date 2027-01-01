"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Bell, CalendarDays, CheckCircle2, LayoutDashboard, UserRound } from "lucide-react";
import type { Visit } from "./visit";

const tabs = [
  ["overview", "Overview", "/portal", LayoutDashboard],
  ["appointments", "Appointments", "/dashboard/appointments", CalendarDays],
  ["notifications", "Notifications", "/dashboard/notifications", Bell],
  ["profile", "My profile", "/dashboard/profile", UserRound],
] as const;

export type PatientSection = typeof tabs[number][0] | "details";

export function PatientNav({ section, change, unread }: {
  section: PatientSection;
  change?: (section: PatientSection) => void;
  unread: boolean;
}) {
  return <nav aria-label="Patient dashboard" className="grid grid-cols-4 border-b border-(--rule) sm:flex sm:gap-6">
    {tabs.map(([key, label, href, Icon]) => {
      const active = (section === "details" ? "appointments" : section) === key;
      const props = {
        className: "relative flex min-h-12 flex-col items-center justify-center gap-1 border-b-2 border-transparent py-3 text-[clamp(10px,2.8vw,13px)] font-semibold text-(--muted) hover:text-(--blue) aria-[current]:border-(--blue) aria-[current]:text-(--blue) sm:flex-row sm:gap-2 sm:px-2 sm:text-sm",
        "aria-current": active ? "page" as const : undefined,
      };
      const content = <><span className="relative"><Icon size={18} aria-hidden />
        {unread && key === "notifications" && <span className="absolute -top-1 -right-1 size-2 rounded-full bg-(--blue)"><span className="sr-only">Unread </span></span>}
      </span>{label}</>;
      return change ? <button key={key} {...props} onClick={() => change(key)}>{content}</button>
        : <Link key={key} {...props} href={href} prefetch={false}>{content}</Link>;
    })}
  </nav>;
}

const heading = "font-heading text-2xl font-semibold tracking-tight";
const panel = "surface-card grid min-w-0 content-start gap-4 p-5 sm:p-8";
const copy = "max-w-[58ch] leading-relaxed text-(--muted)";

export type ProfileFields = { name: string; email: string };

function Profile({ preview, profile, setProfile }: {
  preview: boolean;
  profile: ProfileFields;
  setProfile: (value: ProfileFields) => void;
}) {
  const [editing, setEditing] = useState(false);
  return <section className={panel}>
    <h2 className={heading}>My profile</h2>
    {!preview ? <p className={copy}>You sign in with a code sent to your mobile number. Profile details and editing are not available online yet.</p>
      : editing ? <form className="grid max-w-md gap-4" onSubmit={event => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        setProfile({ name: String(data.get("name")).trim(), email: String(data.get("email")).trim() });
        setEditing(false);
      }}>
        <label className="grid gap-2">Full name<input className="field-control" name="name" required pattern=".*\S.*" defaultValue={profile.name} /></label>
        <label className="grid gap-2">Email (optional)<input className="field-control" type="email" name="email" defaultValue={profile.email} /></label>
        <div className="flex flex-wrap gap-3"><button className="action-primary">Apply preview</button>
          <button type="button" className="action-secondary" onClick={() => setEditing(false)}>Cancel</button></div>
      </form> : <>
        <dl className="grid gap-5 sm:grid-cols-3">
          {[["Full name", profile.name], ["Mobile number", "+1 212 555 0140"], ["Email", profile.email || "Not provided"]].map(([label, value]) =>
            <div key={label}><dt className="text-sm text-(--muted)">{label}</dt><dd className="mt-1 font-semibold wrap-anywhere">{value}</dd></div>)}
        </dl>
        <button className="action-secondary justify-self-start" onClick={() => setEditing(true)}>Edit profile</button>
      </>}
    <div className="border-t border-(--rule) pt-4">
      <h3 className="font-semibold">Account security</h3>
      <p className={copy}>Never share your verification code. Sign out when you finish on a shared device.</p>
    </div>
  </section>;
}

export function PatientSections({ section, preview, visit, change, read, markRead, profile, setProfile }: {
  profile: ProfileFields;
  setProfile: (profile: ProfileFields) => void;
  section: PatientSection;
  preview: boolean;
  visit: Visit | null;
  change: (section: PatientSection) => void;
  read: boolean;
  markRead: () => void;
}) {
  if (section === "profile") return <Profile preview={preview} profile={profile} setProfile={setProfile} />;
  if (section === "notifications") return <section className={panel}>
    <h2 className={heading}>Notifications</h2>
    {visit ? <article className="grid gap-2 border-l-2 border-(--blue) pl-4">
      <h3 className="font-semibold">{visit.status === "confirmed" ? "Appointment confirmed" : "Visit request received"}</h3>
      <p className={copy}>{visit.doctor} · {visit.day} at {visit.time} ET. {visit.status !== "confirmed" && "Please wait for confirmation before you travel."}</p>
      <div className="flex flex-wrap items-center gap-4">
        {preview ? <button className="action-secondary" onClick={() => change("appointments")}>View request</button>
          : <Link className="action-secondary" href="/dashboard/appointments">View appointment details</Link>}
        {preview && (read ? <span role="status" className="text-sm text-(--muted)">Read</span> :
          <button className="min-h-11 font-semibold text-(--blue)" onClick={markRead}>Mark as read</button>)}
      </div>
    </article> : <p className={copy}>{preview ? "No new notifications." : "Online notifications are not available yet. Check your current request under Appointments."}</p>}
  </section>;
  if (section === "details") return <section className={panel}>
    <h2 className={heading}>Appointment details</h2>
    {preview ? <>
      <span className="flex items-center gap-2 text-sm font-semibold text-(--blue)"><CheckCircle2 size={18} aria-hidden /> Completed</span>
      <p>Checkups &amp; general care · Dr. Sara Ellis</p>
      <p className={copy}>March 12, 2025 · 9:00 – 9:45 am ET</p>
      <button className="action-secondary justify-self-start" onClick={() => change("appointments")}>Back to appointments</button>
    </> : <>
      <p className={copy}>Appointment records are not available online yet.</p>
      <Link className="action-secondary justify-self-start" href="/dashboard/appointments">Back to appointments</Link>
    </>}
  </section>;
  if (section === "appointments") return <section className={panel}>
    <h2 className={heading}>Past appointments</h2>
    {preview ? <button className="flex items-center justify-between gap-4 text-left" onClick={() => change("details")}>
      <span><strong>Checkups &amp; general care</strong><span className="mt-1 block text-sm text-(--muted)">Mar 12, 2025 · Dr. Sara Ellis · Completed</span></span>
      <ArrowRight size={18} aria-hidden />
    </button> : <p className={copy}>Visit history is not available online yet. Contact reception if you need a record of a past visit.</p>}
  </section>;
  return null;
}
