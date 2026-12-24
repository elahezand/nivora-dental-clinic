export const interiorLink = `interior-link inline-flex items-center gap-2 rounded-full px-3.5 py-2 -mx-3.5 text-(--blue) font-semibold hover:bg-(--control-surface) motion-safe:transition-colors`;

export const galleryFigure = `motion-safe:[&_.gallery-photo]:transition-transform motion-safe:[&_.gallery-photo]:duration-700
  motion-safe:hover:[&_.gallery-photo]:scale-[1.04] overflow-hidden border border-(--rule) rounded-[var(--card-radius)] bg-(--surface-tint) shadow-(--shadow-soft) [&_img]:block
  [&_img]:w-full [&_img]:h-auto [&_figcaption]:py-4 [&_figcaption]:px-5 [&_figcaption]:text-(--muted)
  [&_figcaption]:bg-(--surface)`;

export const footerColumn = `grid [align-content:start] gap-2.5 [&_p]:font-semibold [&_p]:text-(--blue) [&_p]:mb-1 [&_p]:text-[15px] [&_p]:tracking-[-.01em]
  [&_a]:text-(--muted) [&_a]:motion-safe:transition-colors max-[541px]:[&_a]:py-[5px]`;

export const visitConfirmation = `mx-auto max-w-165 surface-card p-6 sm:p-8
  [&_h2]:text-2xl [&_h2]:font-semibold [&_>_svg]:mb-3 [&_>_svg]:text-(--blue)`;

export const sectionHeading = `home-section-heading flex flex-col items-center gap-3 mb-[clamp(22px,3.3dvh,40px)] text-center
  [&&_h2]:font-heading [&&_h2]:text-[length:clamp(28px,3.1vw,46px)] [&&_h2]:font-semibold
  [&&_h2]:leading-[1.12] [&&_h2]:tracking-[-.02em] [&&_h2]:text-balance [&&_h2]:inline-grid
  [&&_h2]:grid-cols-[clamp(20px,3.8vw,56px)_minmax(0,auto)_clamp(20px,3.8vw,56px)] [&&_h2]:items-center
  [&&_h2]:gap-[clamp(10px,1.4vw,20px)]
  max-sm:[&&_h2]:grid-cols-[clamp(16px,4.6vw,20px)_minmax(0,auto)_clamp(16px,4.6vw,20px)] max-sm:[&&_h2]:gap-x-1.5
  max-sm:[&&_h2::before]:self-start max-sm:[&&_h2::before]:mt-[calc(.56em_-_5.5px)] max-sm:[&&_h2::before]:h-[11px]
  max-sm:[&&_h2::after]:self-start max-sm:[&&_h2::after]:mt-[calc(.56em_-_5.5px)] max-sm:[&&_h2::after]:h-[11px]
  [&&_h2::before]:content-[''] [&&_h2::before]:h-[clamp(13px,1.7vw,23px)]
  [&&_h2::before]:[background:linear-gradient(90deg,transparent,var(--blue)_38%)] [&&_h2::before]:[clip-path:var(--heading-pulse)]
  [&&_h2::after]:content-[''] [&&_h2::after]:h-[clamp(13px,1.7vw,23px)]
  [&&_h2::after]:[background:linear-gradient(90deg,transparent,var(--blue)_38%)] [&&_h2::after]:[clip-path:var(--heading-pulse)] [&&_h2::after]:[scale:-1_1]`;

export const headingLabel = `home-heading-label w-fit max-w-full [&_p]:max-w-[54ch] [&_p]:mt-3 [&_p]:mb-0 [&_p]:mx-auto
  [&_p]:text-[length:clamp(15px,1.2vw,17.5px)] [&_p]:leading-[1.6] [&_p]:text-balance`;

export const planLink = `home-plan-link [&:is(.home-visit_*,.home-doctors_*)]:[background:light-dark(var(--home-navy),#285782)]
  [&:is(.home-visit_*,.home-doctors_*)]:text-white [&:is(.home-visit_*,.home-doctors_*):hover]:bg-[#1a4978]
  inline-flex gap-2 items-center py-3 px-6 border border-transparent rounded-full font-semibold
  bg-[#e8f3ff] text-[#102e4c] shadow-[0_8px_22px_-10px_#0d2a4d4d]
  motion-safe:transition-all motion-safe:duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_26px_-12px_#0d2a4d5c]`;

export const contactLink = `home-contact-link inline-flex gap-2 items-center py-3 px-5.5 border border-[#6986a5] rounded-full
  font-semibold text-[#f4f8ff] motion-safe:transition-all motion-safe:duration-200 hover:-translate-y-0.5`;

export const sectionBase = `home-section w-full m-0 [&_:where(h2)]:text-[length:clamp(28px,3.15vw,48px)] [&_:where(h2)]:font-[700]
  [&_:where(h2)]:leading-[1.09] [&_:where(h2)]:tracking-[-.035em]
  [&_:where(h3)]:text-[length:clamp(18px,1.5vw,22px)] [&_:where(h3)]:font-semibold [&_:where(h3)]:leading-[1.24]
  [&_:where(h3)]:tracking-[-.018em] [&_:where(p)]:text-(--muted) [&_:where(p)]:leading-[1.6]`;

export const dentistFrame = `relative isolate aspect-square overflow-hidden rounded-[28px]
  before:absolute before:inset-[14%_6%_0] before:rounded-[34%_12%_24px_24px]
  before:bg-[linear-gradient(160deg,var(--surface-tint),transparent_85%)]
  after:absolute after:inset-[10%_9%_0_3%] after:rounded-[34%_12%_24px_24px]
  after:border-l after:border-t after:border-[light-dark(#b7cde3,#456d91)] [&_img]:z-1`;
