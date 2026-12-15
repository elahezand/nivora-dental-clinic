"use client";

import { useState } from "react";
import Link from "next/link";

export function VisitPlanner({ initialService, options }: { initialService: string; options: { id: string; name: string }[] }) {
  const [service, setService] = useState(initialService);
  const [reviewed, setReviewed] = useState(false);
  const selected = options.find(({ id }) => id === service)?.name;
  return <div className="interior-card interior-card-wide">
    <label className="planner-label" htmlFor="visit-service">Type of care</label>
    <select id="visit-service" value={service} onChange={(event) => {
      setService(event.target.value);
      setReviewed(false);
    }}>
      <option value="">Choose a service</option>
      {options.map(({ id, name }) => <option value={id} key={id}>{name}</option>)}
    </select>
    <button className="interior-button" type="button" disabled={!selected} onClick={() => setReviewed(true)}>Review visit plan</button>
    <div aria-live="polite">
      {reviewed && selected && <div className="planner-summary">
        <h2>Your visit plan</h2>
        <p>Bring up <strong>{selected.toLowerCase()}</strong> when you arrange your visit. This plan has not been submitted and does not reserve an appointment.</p>
        <Link className="interior-link" href="/contact">Clinic contact information</Link>
      </div>}
    </div>
  </div>;
}
