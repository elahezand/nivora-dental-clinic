import { PatientPortal } from "../../../components/clinic/visit-planner";

export const metadata = { title: "My appointments" };

export default function Page() {
  return <PatientPortal section="appointments" />;
}
