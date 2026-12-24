import Link from "next/link";
import type { Metadata } from "next";
import { Info } from "lucide-react";
import { Interior } from "../../components/layout/interior";
import { VisitPlanner } from "../../components/clinic/visit-planner";
import { services } from "../../components/clinic/services";
import { sampleDoctors } from "../../components/clinic/doctors";

export const metadata: Metadata = { title: "Demo booking" };
const bookingOptions = services.map(({ id, name, previousName }) => ({ id, name, previousName }));

export default async function BookingPage({ searchParams }: { searchParams: Promise<{ service?: string | string[]; doctor?: string | string[]; day?: string; time?: string }> }) {
  const { service, doctor, day, time } = await searchParams;
  const initialDoctor = sampleDoctors.find(({ id }) => id === doctor)?.name ?? "";
  const initialService = bookingOptions.find(({ id }) => id === service)?.id ?? "";
  return <Interior layout="compact" title="Demo booking" description="Choose your dentist and check the time. This is a practice visit only.">
    <div className="mx-auto mb-6 flex max-w-260 flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-[20px] border border-(--rule) bg-(--surface-tint) px-5 py-3 shadow-(--shadow-soft)">
      <p className="flex items-center gap-2.5 text-sm font-medium text-(--ink)">
        <Info size={18} aria-hidden="true" className="shrink-0 text-(--blue)" />
        No appointment will be booked or sent to a clinic.
      </p>
      <Link href="/contact" className="inline-flex min-h-11 items-center rounded-full px-3.5 text-sm font-semibold text-(--blue) hover:bg-(--control-surface) motion-safe:transition-colors">
        View sample contact details →
      </Link>
    </div>
    <VisitPlanner key={`${initialService}:${initialDoctor}:${day}:${time}`} suggestedDay={day} suggestedTime={time}
      initialDoctor={initialDoctor} initialService={initialService} options={bookingOptions} />
  </Interior>;
}
