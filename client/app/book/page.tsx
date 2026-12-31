import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Info } from "lucide-react";
import { Interior } from "../../components/layout/interior";
import { VisitPlanner } from "../../components/clinic/visit-planner";
import { services } from "../../components/clinic/services";
import { sampleDoctors } from "../../components/clinic/doctors";
import { interiorLink, interiorNotice } from "../../components/ui/classes";

export const metadata: Metadata = { title: "Request a visit" };
const bookingOptions = services.map(({ id, name, previousName }) => ({ id, name, previousName }));

export default async function BookingPage({ searchParams }: { searchParams: Promise<{ service?: string | string[]; doctor?: string | string[]; day?: string; time?: string }> }) {
  const { service, doctor, day, time } = await searchParams;
  const initialDoctor = sampleDoctors.find(({ id }) => id === doctor)?.name ?? "";
  const initialService = bookingOptions.find(({ id }) => id === service)?.id ?? "";
  return <Interior layout="compact" title="Request a visit" description="Choose a dentist and the time you’d prefer.">
    <div className={`${interiorNotice} mx-auto mb-6 max-w-260`}>
      <p className="flex items-center gap-2.5 text-sm font-medium text-(--ink)">
        <Info size={18} aria-hidden="true" className="shrink-0 text-(--blue)" />
        Your request is saved to your account. It does not reserve a confirmed appointment.
      </p>
      <Link href="/contact" className={`${interiorLink} mx-0 text-sm`}>
        View sample contact details <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </div>
    <VisitPlanner key={`${initialService}:${initialDoctor}:${day}:${time}`} suggestedDay={day} suggestedTime={time}
      initialDoctor={initialDoctor} initialService={initialService} options={bookingOptions} />
  </Interior>;
}
