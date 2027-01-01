import { RoutePlaceholder } from "../../../components/layout/route-placeholder";

export const metadata = { title: "Manage articles", robots: { index: false } };

export default function Page() {
  return <RoutePlaceholder title="Manage articles" href="/admin" label="Back to overview" />;
}
