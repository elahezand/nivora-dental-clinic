import { RoutePlaceholder } from "../../../../components/layout/route-placeholder";

export const metadata = { title: "Appointment confirmation", robots: { index: false } };

export default function Page() {
  return <RoutePlaceholder title="Appointment confirmation" description="No confirmed appointment is available to display." href="/portal" label="Check my visit request" />;
}
