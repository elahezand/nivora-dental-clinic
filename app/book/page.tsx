import Link from "next/link";
import type { Metadata } from "next";
import { Interior } from "../../components/layout/interior";
import { VisitPlanner } from "../../components/clinic/visit-planner";
import { services } from "../../components/clinic/services";
import { sampleDoctors } from "../../components/clinic/doctors";

export const metadata: Metadata = { title: "Demo booking" };
const bookingOptions = services.map(({ id, name }) => ({ id, name }));

export default async function BookingPage({ searchParams }: { searchParams: Promise<{ service?: string | string[]; doctor?: string | string[]; day?: string; time?: string }> }) {
  const { service, doctor, day, time } = await searchParams;
  const initialDoctor = sampleDoctors.find(({ id }) => id === doctor)?.name ?? "";
  const initialService = bookingOptions.find(({ id }) => id === service)?.id ?? "";
  return <Interior layout="compact" title="Demo booking" description="Choose your dentist and check the time. This is a practice visit only.">
    <div className="mx-auto mb-5 flex max-w-260 flex-wrap items-center justify-between gap-x-4 surface-card bg-(--surface-tint) px-5 py-2">
      <p className="py-2 text-sm text-(--ink)">No appointment will be booked or sent to a clinic.</p>
      <Link href="/contact" className="inline-flex min-h-11 items-center font-semibold text-(--blue) underline underline-offset-4">
        View sample contact details →
      </Link>
    </div>
    <VisitPlanner key={`${initialService}:${initialDoctor}:${day}:${time}`} suggestedDay={day} suggestedTime={time}
      initialDoctor={initialDoctor} initialService={initialService} options={bookingOptions} />
  </Interior>;
}
