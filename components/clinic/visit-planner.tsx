"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { sampleDoctors } from "./doctor-profiles";

const key = "nivora.demo.visit";
const times = ["9:00 am", "10:30 am", "12:00 pm", "2:00 pm", "3:30 pm"];
type Visit = { service: string; doctor: string; day: string; time: string };

function upcomingDays() {
  const date = new Date();
  const days: string[] = [];
  while (days.length < 10) {
    date.setDate(date.getDate() + 1);
    if (date.getDay() !== 0 && date.getDay() !== 6) {
      days.push(date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" }));
    }
  }
  return days;
}

function useDemoVisit() {
  const [visit, setVisit] = useState<Visit | null>(null);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    try {
      const data = JSON.parse(sessionStorage.getItem(key) ?? "null");
      if (data && [data.service, data.doctor, data.day, data.time].every(value => typeof value === "string")) setVisit(data);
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
  return <p><strong>{visit.service}</strong> with {visit.doctor}<br />{visit.day} · {visit.time}</p>;
}

export function VisitPlanner({ initialService, initialDoctor, options }: { initialService: string; initialDoctor: string; options: { id: string; name: string }[] }) {
  const { visit, ready, error, save } = useDemoVisit();
  const [days, setDays] = useState<string[]>([]);
  const [confirmed, setConfirmed] = useState(false);
  useEffect(() => setDays(upcomingDays()), []);
  if (confirmed && visit) return <div className="interior-card interior-card-wide" role="status">
    <CalendarDays aria-hidden="true" />
    <h2>Demo visit saved</h2>
    <Summary visit={visit} />
    <Link className="interior-link" href="/portal">Manage visit in patient portal →</Link>
  </div>;
  return <form className="interior-card interior-card-wide visit-form" onSubmit={event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const service = options.find(option => option.id === data.get("service"));
    if (service && save({ service: service.name, doctor: String(data.get("doctor")), day: String(data.get("day")), time: String(data.get("time")) })) setConfirmed(true);
  }}>
    {visit && <div><h2>Current demo visit</h2><Summary visit={visit} /></div>}
    <label>Type of care
      <select required name="service" defaultValue={initialService}>
        <option value="">Choose a service</option>
        {options.map(({ id, name }) => <option value={id} key={id}>{name}</option>)}
      </select>
    </label>
    <label>Dentist
      <select required name="doctor" defaultValue={initialDoctor}>
        <option value="">Choose a dentist</option>
        {sampleDoctors.map(({ name, role }) => <option key={name} value={name}>{name} · {role}</option>)}
      </select>
    </label>
    <label>Visit date
      <select required name="day" defaultValue="">
        <option value="">Choose a weekday</option>
        {days.map(day => <option key={day}>{day}</option>)}
      </select>
    </label>
    <label>Time at the clinic
      <select required name="time" defaultValue="">
        <option value="">Choose a time</option>
        {times.map(time => <option key={time}>{time}</option>)}
      </select>
    </label>
    <button className="interior-button" disabled={!ready}>{visit ? "Replace demo visit" : "Book demo visit"}</button>
    {error && <p role="alert">{error}</p>}
  </form>;
}

export function DemoPortal() {
  const { visit, ready, error, save } = useDemoVisit();
  const [cancelled, setCancelled] = useState(false);
  return <div className="interior-card interior-card-wide">
    <CalendarDays aria-hidden="true" />
    <div aria-live="polite">
      <h2>{!ready ? "Loading…" : visit ? "Your demo visit" : cancelled ? "Demo visit cancelled" : "No demo visit booked"}</h2>
      {visit && <Summary visit={visit} />}
      {error && <p role="alert">{error}</p>}
    </div>
    <div className="visit-actions">
      <Link className="interior-link" href="/book">{visit ? "Reschedule" : "Book a demo visit"} →</Link>
      {visit && <button type="button" onClick={() => setCancelled(save(null))}>Cancel demo visit</button>}
    </div>
    <div className="planner-summary">
      <h2>Sample history</h2>
      <p>Routine checkup · May 6, 2025<br />Dr. Sara Ellis · Completed</p>
    </div>
  </div>;
}
