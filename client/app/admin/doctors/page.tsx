import { RoutePlaceholder } from "../../../components/layout/route-placeholder";

export const metadata = { title: "Manage dentists", robots: { index: false } };

export default function Page() {
  return <RoutePlaceholder title="Manage dentists" href="/admin" label="Back to overview" />;
}
