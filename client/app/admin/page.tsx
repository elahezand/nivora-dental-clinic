import type { Metadata } from "next";
import Link from "next/link";
import { Interior } from "../../components/layout/interior";

export const metadata: Metadata = { title: "Clinic administration", robots: { index: false } };

const sections = [
  ["Manage dentists", "/admin/doctors"],
  ["Manage services", "/admin/services"],
  ["Manage appointments", "/admin/appointments"],
  ["Appointment calendar", "/admin/calendar"],
  ["Working hours", "/admin/schedules"],
  ["Patients", "/admin/patients"],
  ["Manage articles", "/admin/articles"],
  ["Clinic settings", "/admin/settings"],
];

export default function AdminPage() {
  return <Interior title="Clinic administration" description="You're signed in as an administrator.">
    <ul className="grid gap-3 sm:grid-cols-2">
      {sections.map(([label, href]) => (
        <li key={href}>
          <Link href={href} prefetch={false} className="surface-card flex min-h-16 items-center px-5 py-4 font-semibold text-(--ink) hover:text-(--blue)">
            {label}
          </Link>
        </li>
      ))}
    </ul>
    <Link className="mt-6 inline-flex font-semibold text-(--blue) underline" href="/portal" prefetch={false}>Manage your session</Link>
  </Interior>;
}
