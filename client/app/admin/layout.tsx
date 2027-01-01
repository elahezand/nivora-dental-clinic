import type { ReactNode } from "react";
import Link from "next/link";

export const metadata = { robots: { index: false, follow: false } };

const links = [
  ["Overview", "/admin"],
  ["Manage dentists", "/admin/doctors"],
  ["Manage services", "/admin/services"],
  ["Manage appointments", "/admin/appointments"],
  ["Appointment calendar", "/admin/calendar"],
  ["Working hours", "/admin/schedules"],
  ["Patients", "/admin/patients"],
  ["Manage articles", "/admin/articles"],
  ["Clinic settings", "/admin/settings"],
];

export default function Layout({ children }: { children: ReactNode }) {
  return <>
    <nav aria-label="Administration" className="mx-auto mt-6 flex w-[min(92%,var(--site-content-width))] flex-wrap justify-center gap-2">
      {links.map(([label, href]) => <Link key={href} href={href} prefetch={false} className="action-secondary">{label}</Link>)}
    </nav>
    {children}
  </>;
}
