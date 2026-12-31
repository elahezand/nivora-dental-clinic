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
    nextStep: { href: "#care", label: "See care options" },
  },
  doctors: { title: "Our dentists", message: "Compare three dentist profiles.", state: "waving", nextStep: { href: "#home-doctors-title", label: "Meet the team here" } },
  contact: { title: "Sample hours", message: "Monday to Friday, 9 am to 5 pm ET.", state: "greeting", nextStep: { href: "#footer-reception", label: "See reception details" } },
};
