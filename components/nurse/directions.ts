import type { NurseState, VisitAction } from "../../types/nurse";

export const directions: Record<VisitAction, {
  title: string;
  message: string;
  state: NurseState;
  nextStep?: { href: string; label: string };
}> = {
  treatments: {
    title: "Types of care",
    message: "Compare checkups, implants and more.",
    state: "pointing",
    nextStep: { href: "/services", label: "Explore services" },
  },
  doctors: { title: "Our dentists", message: "Compare three sample profiles.", state: "waving", nextStep: { href: "/doctors", label: "Our doctors" } },
  contact: { title: "Sample hours", message: "Monday to Friday, 9 am to 5 pm ET.", state: "greeting", nextStep: { href: "/contact", label: "Contact & location" } },
};
