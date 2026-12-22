import { interiorLink } from "../../components/ui/classes";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EmmaPlanner } from "../../components/nurse/emma-planner";
import { Interior } from "../../components/layout/interior";

export const metadata: Metadata = { title: "About Nivora" };

export default function AboutPage() {
  return <Interior title="About Nivora Dental Clinic" description="Meet the people behind Nivora and see where your first visit begins.">
    <div className="grid items-center gap-8 md:grid-cols-[1.5fr_1fr] md:gap-16">
      <div className="max-w-[55ch] [&_h2]:text-2xl [&_h2]:font-semibold [&_p]:mt-3 [&_p]:leading-relaxed [&_p]:text-(--muted) [&_a]:mt-3">
        <h2>Get to know your dentist</h2>
        <p>Read about each dentist’s approach, then choose who you’d like to see for your demo visit.</p>
        <Link className={interiorLink} href="/doctors">Meet our dentists →</Link>
        <h2 className="mt-8 border-t border-(--rule) pt-8">Inside the clinic</h2>
        <p>Take a look around reception, the treatment room and the imaging suite before your visit.</p>
        <Link className={interiorLink} href="/gallery">Explore the rooms →</Link>
        <h2 className="mt-8 border-t border-(--rule) pt-8">Meet Emma, your virtual guide</h2>
        <p>Tell Emma what you’d like to discuss. She’ll suggest a sample time for your visit.</p>
        <div className="mt-4"><EmmaPlanner /></div>
      </div>
      <figure className="overflow-hidden border border-(--rule) rounded-[var(--card-radius)] bg-(--surface-tint) [&_img]:block
        [&_img]:w-full [&_img]:h-auto [&_figcaption]:py-3.5 [&_figcaption]:px-5 [&_figcaption]:text-(--muted)
        [&_figcaption]:bg-(--surface) grid [place-items:end_center] pt-4.5
        [background:radial-gradient(ellipse_at_top,var(--surface),var(--surface-tint))] [&_img]:max-w-57.5">
        <Image src="/images/nurse/emma.webp" width={882} height={1285} sizes="230px" alt="Emma, Nivora’s illustrated virtual guide" />
      </figure>
    </div>
  </Interior>;
}
