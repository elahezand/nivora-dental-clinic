"use client";

import { useEffect, useState } from "react";
import type { Visit } from "./visit";

const approved = "Approved";
const waiting = "We're waiting for you";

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

export function EmmaApproval({ visit }: { visit: Visit }) {
  const [animate, setAnimate] = useState(false);
  const approvedText = useTyped(approved, animate, 780);
  const waitingText = useTyped(waiting, animate, 780 + approved.length * 46 + 220);
  const writingDone = approvedText === approved && waitingText === waiting;

  useEffect(() => {
    setAnimate(!prefersReducedMotion());
  }, []);

  return <div className="emma-approval-scene">
    <figure className="emma-approval">
      <img src="/images/nurse/emma.webp" width={882} height={1285} alt="Emma, Nivora Dental Clinic’s virtual nurse, arriving with her tablet" />
    </figure>
    <div className="emma-approval-tablet-wrap">
      <div className="emma-approval-tablet">
        <span className="emma-approval-camera" aria-hidden="true" />
        <div className="emma-approval-screen">
          <p className="emma-approval-kicker">Nivora Dental Clinic</p>
          <p className="emma-approval-line" aria-hidden="true">
            {approvedText}
            {animate && approvedText !== approved && <span className="emma-approval-caret" />}
          </p>
          <p className="emma-approval-wait" aria-hidden="true">
            {waitingText}
            {animate && approvedText === approved && waitingText !== waiting && <span className="emma-approval-caret" />}
          </p>
          <p className="sr-only">Approved. We're waiting for you.</p>
          {writingDone && <dl className="emma-approval-details">
            <div><dt>Service</dt><dd>{visit.service}</dd></div>
            <div><dt>Dentist</dt><dd>{visit.doctor}</dd></div>
            <div><dt>Visit</dt><dd>{visit.day} · {visit.time}</dd></div>
          </dl>}
        </div>
      </div>
    </div>
  </div>;
}
