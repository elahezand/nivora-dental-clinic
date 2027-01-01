import { RoutePlaceholder } from "../../../components/layout/route-placeholder";

export const metadata = { title: "Patients", robots: { index: false } };

export default function Page() {
  return <RoutePlaceholder title="Patients" href="/admin" label="Back to overview" />;
}
