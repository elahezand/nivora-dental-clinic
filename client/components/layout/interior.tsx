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
  return <section className="relative isolate pb-[clamp(56px,7vw,96px)]">
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-1 h-[min(42vh,380px)] [background:linear-gradient(180deg,light-dark(var(--section-tint),transparent),transparent)]" />
    <div className="mx-auto w-[min(92%,var(--site-content-width))] pt-3 md:pt-5">
    <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-sm text-(--muted)">
      <Link href="/" className="inline-flex min-h-11 items-center font-semibold text-(--blue) hover:underline">Home</Link>
      <ChevronRight size={15} aria-hidden="true" />
      <span aria-current="page">{title}</span>
    </nav>
    <div className={split ? "grid items-start gap-[clamp(24px,4vw,56px)] lg:grid-cols-[2fr_3fr]" : "grid gap-[clamp(24px,4vw,56px)]"}>
      <header className={split ? "lg:sticky lg:top-[calc(var(--nav-height)+2rem)] lg:self-start" : layout === "compact" ? "mx-auto max-w-165 text-center [&_h1]:before:mx-auto" :
        "grid items-end gap-4 border-b border-(--rule) pb-6 md:grid-cols-[1fr_40%] md:gap-8"}>
        <h1 className="before:mb-4 before:block before:h-0.5 before:w-14 before:rounded-full before:[background:linear-gradient(90deg,var(--blue),var(--turquoise))] motion-safe:animate-rise font-heading text-[clamp(34px,4.5vw,60px)] leading-[1.06] font-semibold tracking-[-.035em] text-balance">{title}</h1>
        <p className={`motion-safe:animate-rise motion-safe:[animation-delay:80ms] text-base leading-relaxed text-(--muted) md:text-lg ${layout === "standard" ? "" : "mt-4"}`}>{description}</p>
        {visual}
      </header>
      <div className="min-w-0 motion-safe:animate-rise motion-safe:[animation-delay:120ms]">{children}</div>
    </div>
    </div>
  </section>;
}
