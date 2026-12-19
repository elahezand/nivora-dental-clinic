export const interiorLink = `interior-link inline-flex items-center gap-[7px] text-(--blue) font-[650] hover:underline`;

export const galleryFigure = `motion-safe:[&_img]:transition-transform motion-safe:[&_img]:duration-700
  motion-safe:hover:[&_img]:scale-105 overflow-hidden border border-(--rule) rounded-[var(--card-radius)] bg-(--surface-tint) [&_img]:block
  [&_img]:w-full [&_img]:h-auto [&_figcaption]:py-3.5 [&_figcaption]:px-5 [&_figcaption]:text-(--muted)
  [&_figcaption]:bg-(--surface)`;

export const footerColumn = `grid [align-content:start] gap-2 [&_p]:font-bold [&_p]:text-[#a0d4ff] [&_p]:mb-1.5 [&_p]:text-[16px]
  [&_a]:text-(--muted) max-[541px]:[&_a]:py-[5px]`;

export const visitConfirmation = `mx-auto max-w-165 rounded-3xl border border-(--rule) bg-(--surface) p-6 sm:p-8
  [&_h2]:text-2xl [&_h2]:font-semibold [&_>_svg]:mb-3 [&_>_svg]:text-(--blue)`;

export const sectionHeading = `home-section-heading flex flex-col items-center gap-3 mb-[clamp(23px,2.8vw,37px)] text-center
  [&&_h2]:font-heading [&&_h2]:text-[length:clamp(26px,2.85vw,43px)] [&&_h2]:font-semibold
  [&&_h2]:leading-[1.13] [&&_h2]:tracking-[-.015em] [&&_h2]:text-balance [&&_h2]:inline-grid
  [&&_h2]:grid-cols-[clamp(24px,5vw,76px)_minmax(0,auto)_clamp(24px,5vw,76px)] [&&_h2]:items-center
  [&&_h2]:gap-[clamp(8px,1.2vw,19px)] [&&_h2::before]:content-['']
  [&&_h2::before]:h-[clamp(13px,1.7vw,23px)]
  [&&_h2::before]:[background:linear-gradient(90deg,transparent,var(--blue)_38%)]
  [&&_h2::before]:[clip-path:polygon(_0_51%,34%_51%,42%_34%,49%_49%,57%_5%,68%_84%,76%_51%,100%_51%,100%_58%,79%_58%,67%_98%,57%_22%,50%_63%,42%_44%,36%_58%,0_58%_)]
  [&&_h2::after]:content-[''] [&&_h2::after]:h-[clamp(13px,1.7vw,23px)]
  [&&_h2::after]:[background:linear-gradient(90deg,transparent,var(--blue)_38%)]
  [&&_h2::after]:[clip-path:polygon(_0_51%,34%_51%,42%_34%,49%_49%,57%_5%,68%_84%,76%_51%,100%_51%,100%_58%,79%_58%,67%_98%,57%_22%,50%_63%,42%_44%,36%_58%,0_58%_)]
  [&&_h2::after]:[scale:-1_1]`;

export const headingLabel = `home-heading-label w-fit max-w-full [&_p]:max-w-[56ch] [&_p]:mt-2.5 [&_p]:mb-0 [&_p]:mx-auto
  [&_p]:text-[length:clamp(15px,1.2vw,17px)] [&_p]:text-balance`;

export const planLink = `home-plan-link [&:is(.home-visit_*,.home-doctors_*)]:[background:light-dark(var(--home-navy),#285782)]
  [&:is(.home-visit_*,.home-doctors_*)]:text-white [&:is(.home-visit_*,.home-doctors_*):hover]:bg-[#315d89]
  inline-flex gap-2 items-center py-[11px] px-[15px] border border-(--rule) rounded-full font-[650]
  px-[21px] border-transparent bg-[#e8f3ff] text-[#102e4c]`;

export const contactLink = `home-contact-link inline-flex gap-2 items-center py-[11px] px-[15px] border border-(--rule) rounded-[11px]
  font-[650] border-[#6986a5] text-[#f4f8ff]`;

export const sectionBase = `home-section w-full m-0 [&_:where(h2)]:text-[length:clamp(28px,3.15vw,48px)] [&_:where(h2)]:font-[750]
  [&_:where(h2)]:leading-[1.08] [&_:where(h2)]:tracking-[-.046em]
  [&_:where(h3)]:text-[length:clamp(18px,1.55vw,22px)] [&_:where(h3)]:font-bold [&_:where(h3)]:leading-[1.2]
  [&_:where(h3)]:tracking-[-.02em] [&_:where(p)]:text-(--muted) [&_:where(p)]:leading-[1.55]`;

export const dentistFrame = `relative isolate aspect-square overflow-hidden
  before:absolute before:inset-[18%_6%_0] before:rounded-[32%_8%_0_0]
  before:bg-(--section-tint)
  after:absolute after:inset-[14%_10%_0_2%] after:rounded-[32%_8%_0_0]
  after:border-l after:border-t after:border-[light-dark(#86b5dc,#497599)] [&_img]:z-1`;
