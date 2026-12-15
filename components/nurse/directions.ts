import type { NurseState, VisitAction } from "../../types/nurse";

export const directions: Record<VisitAction, {
  title: string;
  message: string;
  state: NurseState;
  nextStep?: { href: string; label: string };
}> = {
  book: {
    title: "Let’s plan your visit.",
    message: "Choose the care you’d like to discuss at your visit.",
    state: "confirmation",
    nextStep: { href: "/book", label: "Plan an appointment" },
  },
  treatments: {
    title: "I’ll show you around.",
    message: "Explore our services, from checkups to cosmetic dentistry.",
    state: "pointing",
    nextStep: { href: "/services", label: "Explore services" },
  },
  doctors: { title: "Meet your care team.", message: "The doctor directory is coming soon.", state: "waving", nextStep: { href: "/doctors", label: "Our doctors" } },
  portal: { title: "Your patient portal.", message: "Online access to appointments and records is coming soon.", state: "explaining", nextStep: { href: "/portal", label: "View patient portal" } },
  contact: { title: "Let’s get in touch.", message: "Find the latest about our location and opening hours.", state: "greeting", nextStep: { href: "/contact", label: "Contact & location" } },
};
