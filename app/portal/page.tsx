import type { Metadata } from "next";
import { DemoPortal } from "../../components/clinic/visit-planner";
import { Interior } from "../../components/layout/interior";

export const metadata: Metadata = { title: "Patient Portal" };

export default function PortalPage() {
  return <Interior layout="compact" title="Patient portal" description="Demo only. Manage a sample visit in this tab. No patient account or real records are connected.">
    <DemoPortal />
  </Interior>;
}
