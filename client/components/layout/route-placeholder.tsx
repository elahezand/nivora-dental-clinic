import Link from "next/link";
import { Interior } from "./interior";

export function RoutePlaceholder({ title, description = "This section is not available yet.", href, label }: {
  title: string;
  description?: string;
  href: string;
  label: string;
}) {
  return <Interior title={title} description={description}>
    <div className="surface-card mx-auto grid max-w-xl place-items-center p-6 sm:p-8">
      <Link className="action-primary" href={href} prefetch={false}>{label}</Link>
    </div>
  </Interior>;
}
