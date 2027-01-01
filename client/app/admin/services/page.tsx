import { RoutePlaceholder } from "../../../components/layout/route-placeholder";

export const metadata = { title: "Manage services", robots: { index: false } };

export default function Page() {
  return <RoutePlaceholder title="Manage services" href="/admin" label="Back to overview" />;
}
