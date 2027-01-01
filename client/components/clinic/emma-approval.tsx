"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Visit } from "./visit";

function prefersReducedMotion() {
  return typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function useTyped(text: string, active: boolean, delay: number) {
  const [shown, setShown] = useState(active ? "" : text);

  useEffect(() => {
    if (!active) {
      setShown(text);
      return;
    }
    setShown("");
    let index = 0;
    let tick = 0;
    const start = window.setTimeout(() => {
      tick = window.setInterval(() => {
        index += 1;
        setShown(text.slice(0, index));
        if (index >= text.length) window.clearInterval(tick);
      }, 46);
    }, delay);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(tick);
    };
  }, [active, delay, text]);

  return shown;
}

export function EmmaApproval({ visit, includeSchedule = false }: { visit: Visit; includeSchedule?: boolean }) {
  const approved = visit.status === "confirmed";
  const line = approved ? "Approved" : "Request received";
  const wait = approved ? "We're waiting for you" : "Your preferred time is awaiting confirmation.";
  const [animate, setAnimate] = useState(false);
  const lineText = useTyped(line, animate, 780);
  const waitText = useTyped(wait, animate, 780 + line.length * 46 + 220);

  useEffect(() => {
    setAnimate(!prefersReducedMotion());
  }, []);

  return <div className="emma-approval-scene">
    <figure className="emma-approval">
      <Image src="/images/nurse/emma.webp" width={882} height={1285} sizes="(min-width: 760px) 200px, 180px"
        alt="Emma, Nivora Dental Clinic’s virtual nurse, arriving with her tablet" />
    </figure>
    <div className="emma-approval-tablet-wrap">
      <div className="emma-approval-tablet">
        <span className="emma-approval-camera" aria-hidden="true" />
        <div className="emma-approval-screen">
          <p className="emma-approval-kicker">Nivora Dental Clinic</p>
          <p className="emma-approval-line" aria-hidden="true">
            {lineText}
            {animate && lineText !== line && <span className="emma-approval-caret" />}
          </p>
          <p className="emma-approval-wait" aria-hidden="true">
            {waitText}
            {animate && lineText === line && waitText !== wait && <span className="emma-approval-caret" />}
          </p>
          <p className="sr-only">{line}. {wait}</p>
          <dl className="emma-approval-details">
            <div><dt>Service</dt><dd>{visit.service}</dd></div>
            <div><dt>Dentist</dt><dd>{visit.doctor}</dd></div>
            {includeSchedule && <div><dt>Visit</dt><dd>{visit.day} · {visit.time}</dd></div>}
          </dl>
        </div>
      </div>
    </div>
  </div>;
}
