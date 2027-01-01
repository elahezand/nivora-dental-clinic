import { RoutePlaceholder } from "../../../../components/layout/route-placeholder";

export const metadata = { title: "Article details", robots: { index: false } };

export default function Page() {
  return <RoutePlaceholder title="Article details" href="/articles" label="Back to articles" />;
}
