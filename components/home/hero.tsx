"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, CircleUserRound, MapPin, RotateCcw, Stethoscope } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useVisit } from "../../stores/visit";
import { directions } from "../nurse/directions";
import { Emma } from "../nurse/emma";
import { Tooth } from "../ui/brand";

const actions = [
  { id: "book", label: "Book Appointment", icon: CalendarDays },
  { id: "treatments", label: "Our Services", icon: Tooth },
  { id: "doctors", label: "Our Doctors", icon: Stethoscope },
  { id: "portal", label: "Patient portal", icon: CircleUserRound },
  { id: "contact", label: "Contact & Location", icon: MapPin },
] as const;

export function Hero() {
  const action = useVisit((store) => store.action);
  const select = useVisit((store) => store.select);
  const direction = action ? directions[action] : null;
  const reducedMotion = useReducedMotion();

  return <section className="hero" aria-labelledby="hero-title">
    <div className="hero-scene">
      <div className="reception-art">
        <Image className="clinic-image" src="/images/clinic/reception.webp" alt="" fill sizes="(max-width: 1032px) 1032px, 100vw" preload />
        <div className="reception-lights" aria-hidden="true">
          <div className="reception-desk-light" />
        </div>
      </div>
      <div className="scene-wash" />
      <div className="reception-sign" aria-hidden="true"><Tooth /></div>
      <Emma state={direction?.state ?? "idle"} />
      <div id="emma" className={action ? "emma-panel" : "emma-panel emma-welcome"} tabIndex={-1}>
        <h1 id="hero-title" className="sr-only">Welcome to Nivora Dental Clinic</h1>
        {action && <div className="emma-panel-header">
          <span>Emma · Virtual guide</span>
          <button className="reset" type="button" onClick={() => select(null)} aria-label="Reset Emma’s greeting"><RotateCcw size={15} /></button>
        </div>}
        <div className="emma-message" aria-live="polite" aria-atomic="true">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={action ?? "welcome"} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reducedMotion ? 0 : 0.12 }}>
              <p className="emma-message-title">{direction ? direction.title : <>Welcome to<br /><strong>Nivora</strong> Dental Clinic</>}</p>
              <p className="emma-message-copy">{direction?.message ?? "How can we help you today?"}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        {direction?.nextStep && <Link className="panel-link" href={direction.nextStep.href}>{direction.nextStep.label} <ArrowRight size={15} /></Link>}
      </div>
    </div>
    <nav className="action-dock" aria-label="Ask Emma for help">
      {actions.map(({ id, label, icon: Icon }) => <button key={id} type="button" className={id === "book" ? "hero-action primary-action" : "hero-action"} aria-controls="emma" aria-pressed={action === id} onClick={() => {
        select(id);
        document.getElementById("emma")?.scrollIntoView({ block: "nearest", behavior: reducedMotion ? "instant" : "smooth" });
      }}>
        <span className="action-icon"><Icon size={36} /></span>
        <span className="action-label">{label}</span>
        {id === "book" && <span className="action-arrow"><ArrowRight size={19} /></span>}
      </button>)}
    </nav>
  </section>;
}
