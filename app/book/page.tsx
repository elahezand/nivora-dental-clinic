import type { Metadata } from "next";
import { Interior } from "../../components/layout/interior";
import { VisitPlanner } from "../../components/clinic/visit-planner";
import { services } from "../../components/clinic/services";
import { sampleDoctors } from "../../components/clinic/doctor-profiles";

export const metadata: Metadata = { title: "Book Appointment" };
const bookingOptions = services.map(({ id, name }) => ({ id, name }));

export default async function BookingPage({ searchParams }: { searchParams: Promise<{ service?: string | string[]; doctor?: string | string[] }> }) {
  const { service, doctor } = await searchParams;
  const initialDoctor = sampleDoctors.find(({ id }) => id === doctor)?.name ?? "";
  const initialService = bookingOptions.find(({ id }) => id === service)?.id ?? "";
  return <Interior layout="compact" title="Plan your appointment" description="Try a demo booking. Your choices stay in this browser tab and won’t reserve a real appointment.">
    <VisitPlanner key={`${initialService}:${initialDoctor}`} initialDoctor={initialDoctor} initialService={initialService} options={bookingOptions} />
  </Interior>;
}
