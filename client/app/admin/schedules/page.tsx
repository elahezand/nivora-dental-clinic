import { RoutePlaceholder } from "../../../components/layout/route-placeholder";

export const metadata = { title: "Working hours", robots: { index: false } };

export default function Page() {
  return <RoutePlaceholder title="Working hours" href="/admin" label="Back to overview" />;
}
