import { notFound } from "next/navigation";
import { sampleDoctors } from "../../../../components/clinic/doctors";
import { Interior } from "../../../../components/layout/interior";
import Link from "next/link";

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = sampleDoctors.find(entry => entry.id === slug);
  if (!item) notFound();
  return <Interior title={item.name} description={item.bio}>
    <div className="surface-card mx-auto grid max-w-xl gap-4 p-6 text-center sm:p-8">
      <p className="text-sm font-semibold text-(--blue)">{item.role}</p>
      <Link className="action-primary mx-auto" href={`/appointment?doctor=${item.id}`}>Request a visit</Link>
    </div>
  </Interior>;
}
