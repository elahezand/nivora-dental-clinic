import { RoutePlaceholder } from "../../../components/layout/route-placeholder";

export const metadata = { title: "Articles", robots: { index: false } };

export default function Page() {
  return <RoutePlaceholder title="Articles" description="This section is not available yet." href="/" label="Back to home" />;
}
