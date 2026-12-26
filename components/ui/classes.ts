export const interiorLink = `interior-link inline-flex min-h-11 items-center gap-2 rounded-full px-3.5 py-2 -mx-3.5 text-(--blue) font-semibold hover:bg-(--control-surface) motion-safe:transition-colors`;

export const interiorNotice = "flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-[var(--card-radius)] border border-(--rule) bg-(--surface-tint) px-5 py-3";

export const footerColumn = `grid [align-content:start] gap-2.5 [&_p]:font-semibold [&_p]:text-(--blue) [&_p]:mb-1 [&_p]:text-[15px] [&_p]:tracking-[-.01em]
  [&_a]:text-(--muted) [&_a]:motion-safe:transition-colors max-[541px]:[&_a]:py-[5px]`;

export const visitConfirmation = `mx-auto max-w-260 surface-card p-6 sm:p-8
  [&_h2]:text-2xl [&_h2]:font-semibold [&_>_svg]:mb-3 [&_>_svg]:text-(--blue)`;

export const sectionHeading = `home-section-heading flex flex-col items-center gap-3 mb-[clamp(20px,3dvh,36px)] text-center
  [&&_h2]:font-heading [&&_h2]:text-[length:clamp(28px,3.1vw,46px)] [&&_h2]:font-semibold
  [&&_h2]:leading-[1.12] [&&_h2]:tracking-[-.02em] [&&_h2]:text-balance`;

export const sectionHeadingWithMarks = `${sectionHeading} [&&_h2]:inline-grid
  [&&_h2]:[--heading-mark:clamp(19px,2.4vw,30px)] max-sm:[&&_h2]:[--heading-mark:17px]
  [&&_h2]:grid-cols-[var(--heading-mark)_minmax(0,auto)_var(--heading-mark)] [&&_h2]:items-center
  [&&_h2]:gap-[clamp(8px,1.4vw,18px)]
  [&&_h2::before]:content-[''] [&&_h2::after]:content-['']
  [&&_h2::before]:size-(--heading-mark) [&&_h2::after]:size-(--heading-mark)
  [&&_h2::before]:bg-(--blue) [&&_h2::after]:bg-(--blue)
  [&&_h2::before]:[mask:var(--heading-enamel)_center/contain_no-repeat] [&&_h2::after]:[mask:var(--heading-enamel)_center/contain_no-repeat]
  [&&_h2::after]:-scale-x-100`;

export const headingLabel = `home-heading-label w-fit max-w-full [&_p]:max-w-[54ch] [&_p]:mt-3 [&_p]:mb-0 [&_p]:mx-auto
  [&_p]:text-[length:clamp(15px,1.2vw,17.5px)] [&_p]:leading-[1.6] [&_p]:text-balance`;

export const planLink = `home-plan-link [&:is(.home-visit_*,.home-doctors_*)]:[background:var(--primary-action)]
  [&:is(.home-visit_*,.home-doctors_*)]:text-white [&:is(.home-visit_*,.home-doctors_*):hover]:bg-[var(--home-navy)]
  inline-flex gap-2 items-center py-3 px-6 border border-transparent rounded-full font-semibold
  bg-[#e5f1ed] text-[#142e4a] shadow-[0_8px_22px_-10px_#0d2a4d4d]
  motion-safe:transition-all motion-safe:duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_26px_-12px_#0d2a4d5c]`;

export const contactLink = `home-contact-link inline-flex gap-2 items-center py-3 px-5.5 border border-[#78aaa1] rounded-full
  font-semibold text-[#f4f8ff] motion-safe:transition-all motion-safe:duration-200 hover:-translate-y-0.5`;

export const sectionBase = `home-section w-full m-0 [&_:where(h2)]:font-heading [&_:where(h2)]:text-[length:clamp(28px,3.1vw,46px)] [&_:where(h2)]:font-semibold
  [&_:where(h2)]:leading-[1.12] [&_:where(h2)]:tracking-[-.02em]
  [&_:where(h3)]:text-[length:clamp(18px,1.45vw,21px)] [&_:where(h3)]:font-semibold [&_:where(h3)]:leading-[1.28]
  [&_:where(h3)]:tracking-[-.015em] [&_:where(p)]:text-(--muted) [&_:where(p)]:text-[length:clamp(14.5px,1.1vw,16.5px)] [&_:where(p)]:leading-[1.6]`;

export const dentistFrame = `relative isolate aspect-square overflow-hidden rounded-[28px]
  before:absolute before:inset-[14%_6%_0] before:rounded-[34%_12%_24px_24px]
  before:bg-[linear-gradient(160deg,var(--surface-tint),transparent_85%)]
  after:absolute after:inset-[10%_9%_0_3%] after:rounded-[34%_12%_24px_24px]
  after:border-l after:border-t after:border-[light-dark(#b7cde3,#456d91)] [&_img]:z-1`;
