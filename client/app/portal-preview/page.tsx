import { notFound } from "next/navigation";
import { VisitPreview } from "../../components/clinic/visit-planner";

export const metadata = { title: "Portal preview", robots: { index: false } };

export default function PortalPreviewPage() {
  if (process.env.NODE_ENV !== "development") notFound();
  return <VisitPreview />;
}
