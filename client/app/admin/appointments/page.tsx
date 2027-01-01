import { RoutePlaceholder } from "../../../components/layout/route-placeholder";

export const metadata = { title: "Manage appointments", robots: { index: false } };

export default function Page() {
  return <RoutePlaceholder title="Manage appointments" description="No confirmed appointment is available to display." href="/admin" label="Back to overview" />;
}
