import type { Metadata } from "next";
import { PatientPortal } from "../../components/clinic/visit-planner";

export const metadata: Metadata = { title: "Patient portal", robots: { index: false } };

export default function PortalPage() {
  return <PatientPortal />;
}
