import Image from "next/image";

export function VeneersCompare() {
  return (
    <figure className="surface-card mx-auto m-0 w-full max-w-[420px] overflow-hidden md:max-w-none
      book:min-[900px]:max-w-[max(320px,calc((var(--scene-height)_-_300px)*1.75))]!">
      <Image
        src="/images/clinic/veneers-smile-comparison-v2.webp"
        width={1774}
        height={887}
        sizes="(min-width: 1480px) 640px, (min-width: 900px) 47vw, (min-width: 768px) 46vw, 420px"
        alt="Simulated before-and-after smiles showing a subtle change to the front teeth"
        className="block h-auto w-full min-[900px]:aspect-[7/4] min-[900px]:object-cover"
      />
      <div
        aria-hidden="true"
        className="grid grid-cols-2 divide-x divide-(--rule) border-y border-(--rule) text-center text-xs font-semibold text-(--ink) sm:text-sm [&_span]:py-2"
      >
        <span>Before</span>
        <span>After</span>
      </div>
      <figcaption className="bg-(--warm-tint) px-3 py-2 text-center text-[11px] leading-snug text-(--muted) sm:text-xs">
        Illustrative example. No patient photos or treatment results.
      </figcaption>
    </figure>
  );
}
