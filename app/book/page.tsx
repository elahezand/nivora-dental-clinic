import type { Metadata } from "next";
import { Interior } from "../../components/layout/interior";
import { VisitPlanner } from "../../components/clinic/visit-planner";
import { services } from "../../components/clinic/services";

export const metadata: Metadata = { title: "Book Appointment" };

export default async function BookingPage({ searchParams }: { searchParams: Promise<{ service?: string | string[] }> }) {
  const { service } = await searchParams;
  const initialService = services.find(({ id }) => id === service)?.id ?? "";
  return <Interior title="Plan your appointment" description="Choose the care you’d like to discuss. Online booking is currently unavailable.">
    <VisitPlanner key={initialService} initialService={initialService} options={services.map(({ id, name }) => ({ id, name }))} />
  </Interior>;
}
