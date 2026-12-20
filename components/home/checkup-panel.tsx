import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { contactLink, planLink, sectionBase, sectionHeading } from "../ui/classes";
import { CheckupEmblem } from "./checkup-emblem";

export function CheckupPanel() {
  return (
    <section className={`${sectionBase} home-next grid items-center bg-(--section-base) py-7 book:min-h-[clamp(196px,34dvh,280px)] max-[781px]:py-4 text-white
      [&_.home-section-heading]:m-0 [&_.home-section-heading]:text-left [&_.home-section-heading]:items-start
      [&&_.home-section-heading_h2]:block [&&_.home-section-heading_h2]:w-full
      [&&_.home-section-heading_h2]:scroll-mt-12.5
      [&&_.home-section-heading_h2]:text-[length:clamp(23px,2.4vw,36px)]
      [&&_.home-section-heading_h2]:leading-[1.09] [&&_.home-section-heading_h2]:tracking-[-.035em]
      [&&_.home-section-heading_h2]:text-balance [&&_.home-section-heading_h2::before]:[content:none]
      [&&_.home-section-heading_h2::after]:[content:none] [&_.home-links]:flex-col [&_.home-links]:gap-2
      [&_.home-links]:pl-[clamp(24px,4vw,62px)] [&_.home-links]:[border-left:1px_dashed_#afd7ff70]
      [&_.home-plan-link]:bg-(--button-face) [&_.home-plan-link]:text-[#0d3258] [&_.home-plan-link]:py-[13px]
      [&_.home-plan-link]:px-6 [&_.home-contact-link]:[border:0] [&_.home-contact-link]:text-[14px]
      [&_.home-contact-link]:py-1.5 [&_.home-contact-link]:px-2.5
      max-[781px]:[&_.home-section-heading]:items-center max-[781px]:[&_.home-section-heading]:text-center
      max-[781px]:[&_.home-links]:gap-[3px] max-[781px]:[&_.home-links]:pt-2.5 max-[781px]:[&_.home-links]:pb-0
      max-[781px]:[&_.home-links]:px-0 max-[781px]:[&_.home-links]:[border-left:none]
      max-[781px]:[&_.home-links]:[border-top:1px_dashed_#afd7ff70] [&_a:hover]:underline
      [&_a:focus-visible]:[outline-color:#b7dcff]`} aria-labelledby="home-next-title">
      <div className="checkup-panel motion-safe:[&_a]:transition-transform motion-safe:[&_a:hover]:-translate-y-1 w-[min(92%,var(--site-content-width))] mx-auto grid
        grid-cols-[minmax(0,1fr)_minmax(180px,30%)_auto] items-center gap-[3%] py-[clamp(12px,1.1vw,18px)] px-[4%]
        rounded-3xl
        [background:url('/images/clinic/footer-smile.svg')_44%_45%_/_86%_auto_no-repeat,var(--home-blue-gradient)]
        shadow-[inset_0_0_0_1px_#bde3ff38,0_16px_30px_#03172d24] max-[781px]:grid-cols-[minmax(0,1fr)]
        max-[781px]:gap-0.5 max-[781px]:pt-4 max-[781px]:pb-3 max-[781px]:px-[5%]
        max-[781px]:[background-size:160%_auto,cover]">
        <header className={sectionHeading}>
          <h2 id="home-next-title"><span>Ready for your next checkup?</span></h2>
        </header>
        <CheckupEmblem />
        <div className="home-links flex flex-wrap justify-center items-center gap-[12px_22px]">
          <Link className={planLink} href="/book"><CalendarDays size={19} aria-hidden="true" /> Choose a time <ArrowRight size={17} aria-hidden="true" /></Link>
          <Link className={contactLink} href="/contact"><MapPin size={19} aria-hidden="true" /> Contact &amp; location</Link>
        </div>
      </div>
    </section>
  );
}
