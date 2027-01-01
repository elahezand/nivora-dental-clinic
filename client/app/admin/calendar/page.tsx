import { RoutePlaceholder } from "../../../components/layout/route-placeholder";

export const metadata = { title: "Appointment calendar", robots: { index: false } };

export default function Page() {
  return <RoutePlaceholder title="Appointment calendar" href="/admin" label="Back to overview" />;
}
