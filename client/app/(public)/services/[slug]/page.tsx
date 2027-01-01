import { notFound } from "next/navigation";
import { services } from "../../../../components/clinic/services";
import { Interior } from "../../../../components/layout/interior";
import Link from "next/link";

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = services.find(entry => entry.id === slug);
  if (!item) notFound();
  return <Interior title={item.name} description={item.description}>
    <div className="surface-card mx-auto grid max-w-xl place-items-center p-6 sm:p-8">
      <Link className="action-primary" href={`/appointment?service=${item.id}`}>Request a visit</Link>
    </div>
  </Interior>;
}
