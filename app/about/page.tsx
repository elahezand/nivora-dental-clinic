import { interiorLink } from "../../components/ui/classes";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Interior } from "../../components/layout/interior";

export const metadata: Metadata = { title: "About Nivora" };

export default function AboutPage() {
  return <Interior title="About Nivora Dental Clinic" description="Dental care and aesthetic dentistry.">
    <div className="grid items-center gap-8 md:grid-cols-[1.5fr_1fr] md:gap-16">
      <div className="max-w-[55ch] [&_h2]:text-2xl [&_h2]:font-semibold [&_p]:mt-3 [&_p]:leading-relaxed [&_p]:text-(--muted) [&_a]:mt-3">
        <h2>Start with your questions</h2>
        <p>Explore the care options and use the visit planner to think through what you’d like to discuss.</p>
        <Link className={interiorLink} href="/services">Explore dental services</Link>
        <h2 className="mt-8 border-t border-(--rule) pt-8">Meet Emma, your virtual guide</h2>
        <p>Emma helps you find services, visit planning, and clinic information from the home page.</p>
        <Link className={interiorLink} href="/#emma">Meet Emma</Link>
      </div>
      <figure className="overflow-hidden border border-(--rule) rounded-[var(--card-radius)] bg-(--surface-tint) [&_img]:block
        [&_img]:w-full [&_img]:h-auto [&_figcaption]:py-3.5 [&_figcaption]:px-5 [&_figcaption]:text-(--muted)
        [&_figcaption]:bg-(--surface) grid [place-items:end_center] pt-4.5
        [background:radial-gradient(ellipse_at_top,var(--surface),var(--surface-tint))] [&_img]:max-w-57.5">
        <Image src="/images/nurse/emma.webp" width={882} height={1285} sizes="300px" alt="Emma, Nivora’s illustrated virtual guide" />
      </figure>
    </div>
  </Interior>;
}
