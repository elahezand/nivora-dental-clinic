import { PatientPortal } from "../../../components/clinic/visit-planner";

export const metadata = { title: "My profile" };

export default function Page() {
  return <PatientPortal section="profile" />;
}
