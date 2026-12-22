import Link from "next/link";
import type { Metadata } from "next";
import { Interior } from "../../components/layout/interior";
import { VisitPlanner } from "../../components/clinic/visit-planner";
import { services } from "../../components/clinic/services";
import { sampleDoctors } from "../../components/clinic/doctors";

export const metadata: Metadata = { title: "Demo booking" };
const bookingOptions = services.map(({ id, name }) => ({ id, name }));

export default async function BookingPage({ searchParams }: { searchParams: Promise<{ service?: string | string[]; doctor?: string | string[] }> }) {
  const { service, doctor } = await searchParams;
  const initialDoctor = sampleDoctors.find(({ id }) => id === doctor)?.name ?? "";
  const initialService = bookingOptions.find(({ id }) => id === service)?.id ?? "";
  return <Interior layout="compact" title="Demo booking" description="Try choosing a dentist and time. No appointment will be reserved and no request will be sent.">
    <div className="mx-auto mb-5 flex max-w-260 flex-wrap items-center justify-between gap-x-4 rounded-2xl bg-(--surface-tint) px-5 py-2">
      <p className="py-2 text-sm text-(--ink)">This sample clinic has no live reception desk.</p>
      <Link href="/contact" className="inline-flex min-h-11 items-center font-semibold text-(--blue) underline underline-offset-4">
        View sample contact details →
      </Link>
    </div>
    <VisitPlanner key={`${initialService}:${initialDoctor}`} initialDoctor={initialDoctor} initialService={initialService} options={bookingOptions} />
  </Interior>;
}
