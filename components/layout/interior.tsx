import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

type InteriorProps = {
  title: string;
  description: string;
  children: ReactNode;
  layout?: "standard" | "split" | "compact";
  visual?: ReactNode;
};

export function Interior({ title, description, children, layout = "standard", visual }: InteriorProps) {
  const split = layout === "split";
  return <section className="mx-auto w-[min(92%,var(--site-content-width))] pt-3 pb-14 md:pt-5 md:pb-20">
    <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-sm text-(--muted)">
      <Link href="/" className="inline-flex min-h-11 items-center font-semibold text-(--blue) hover:underline">Home</Link>
      <ChevronRight size={15} aria-hidden="true" />
      <span aria-current="page">{title}</span>
    </nav>
    <div className={split ? "grid items-start gap-8 lg:grid-cols-[2fr_3fr] lg:gap-[6%]" : "grid gap-8"}>
      <header className={split ? "lg:sticky lg:top-8 lg:self-start" : layout === "compact" ? "mx-auto max-w-165 text-center [&_h1]:before:mx-auto" :
        "grid items-end gap-4 border-b border-(--rule) pb-6 md:grid-cols-[1fr_40%] md:gap-8"}>
        <h1 className="before:mb-4 before:block before:h-1 before:w-12 before:rounded-full before:bg-gradient-to-r before:from-(--blue) before:to-(--turquoise) motion-safe:animate-rise font-heading text-[clamp(34px,4.5vw,60px)] leading-[1.06] font-bold tracking-[-.045em] text-balance">{title}</h1>
        <p className={`motion-safe:animate-rise motion-safe:[animation-delay:80ms] text-base leading-relaxed text-(--muted) md:text-lg ${layout === "standard" ? "" : "mt-4"}`}>{description}</p>
        {visual}
      </header>
      <div className="min-w-0 motion-safe:animate-rise motion-safe:[animation-delay:120ms]">{children}</div>
    </div>
  </section>;
}
