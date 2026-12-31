import type { Metadata } from "next";
import Link from "next/link";
import { Interior } from "../../components/layout/interior";

export const metadata: Metadata = { title: "Clinic administration", robots: { index: false } };

export default function AdminPage() {
  return <Interior layout="compact" title="Clinic administration" description="You're signed in as an administrator.">
    <Link className="mx-auto block w-fit font-semibold text-(--blue) underline" href="/portal" prefetch={false}>Manage your session</Link>
  </Interior>;
}
