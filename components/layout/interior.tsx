import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

type InteriorProps = {
  title: string;
  description: string;
  children: ReactNode;
  layout?: "standard" | "split" | "compact";
  visual?: ReactNode;
};

export function Interior({ title, description, children, layout = "standard", visual }: InteriorProps) {
  const split = layout === "split";
  return <section className="mx-auto w-[min(92%,var(--site-content-width))] pt-7 pb-16 md:pt-10 md:pb-24">
    <Link href="/" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-(--blue) hover:underline">
      <ArrowLeft size={16} /> Home
    </Link>
    <div className={split ? "grid items-start gap-8 lg:grid-cols-[2fr_3fr] lg:gap-[6%]" : "grid gap-8"}>
      <header className={split ? "lg:sticky lg:top-8" : layout === "compact" ? "mx-auto max-w-165 text-center" :
        "grid items-end gap-4 border-b border-(--rule) pb-6 md:grid-cols-[1fr_40%] md:gap-8"}>
        <h1 className="motion-safe:animate-rise font-heading text-[clamp(34px,4.5vw,60px)] leading-[1.06] font-bold tracking-[-.045em] text-balance">{title}</h1>
        <p className={`motion-safe:animate-rise motion-safe:[animation-delay:80ms] text-base leading-relaxed text-(--muted) md:text-lg ${layout === "standard" ? "" : "mt-4"}`}>{description}</p>
        {visual}
      </header>
      <div className="min-w-0 motion-safe:animate-rise motion-safe:[animation-delay:120ms]">{children}</div>
    </div>
  </section>;
}
