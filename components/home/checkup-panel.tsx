import { EmmaPlanner } from "../nurse/emma-planner";
import { CheckupEmblem } from "./checkup-emblem";

export function CheckupPanel() {
  return (
    <section aria-labelledby="home-next-title"
      className="mx-auto grid w-[min(92%,var(--site-content-width))] grid-cols-[minmax(0,1fr)_clamp(76px,29vw,156px)]
        items-center gap-x-3 gap-y-4 border-b border-white/20 py-[clamp(24px,4vw,48px)] text-white
        md:grid-cols-[minmax(0,1fr)_minmax(128px,22%)_auto] md:gap-x-[clamp(16px,3vw,48px)]">
      <div className="min-w-0">
        <h2 id="home-next-title" className="font-heading text-[clamp(24px,3.6vw,52px)] leading-[1.06] font-semibold text-pretty">
          Ready for your next checkup?
        </h2>
        <p className="mt-1.5 text-sm text-[#ccdef0] sm:text-base">Emma can help you pick a sample time.</p>
      </div>
      <div className="col-start-2 row-span-2 row-start-1 w-full self-center [background:radial-gradient(ellipse_at_center,#63e3e51c,transparent_68%)] md:row-span-1">
        <CheckupEmblem />
      </div>
      <div className="col-start-1 row-start-2 justify-self-start md:col-start-3 md:row-start-1 md:justify-self-end">
        <EmmaPlanner />
      </div>
    </section>
  );
}
