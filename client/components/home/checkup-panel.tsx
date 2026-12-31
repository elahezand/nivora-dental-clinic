import { EmmaPlanner } from "../nurse/emma-planner";
import { CheckupEmblem } from "./checkup-emblem";

export function CheckupPanel() {
  return (
    <section aria-labelledby="home-next-title"
      className="home-checkup mx-auto my-[clamp(24px,4vw,44px)] grid w-[min(92%,var(--site-content-width))] grid-cols-[minmax(0,1fr)_clamp(76px,29vw,156px)]
        items-center gap-x-4 gap-y-4 rounded-[28px] border border-(--rule)
        [background:linear-gradient(125deg,var(--surface),var(--surface-soft))]
        px-[clamp(20px,4vw,52px)] py-[clamp(24px,3.6vw,44px)] shadow-(--shadow-soft) text-(--ink)
        md:grid-cols-[minmax(0,1fr)_minmax(128px,22%)_auto] md:gap-x-[clamp(16px,3vw,48px)]
        max-md:my-2 max-md:grid-cols-[minmax(0,1fr)_clamp(56px,19vw,96px)] max-md:gap-2 max-md:rounded-2xl max-md:px-3.5 max-md:py-3
        max-[359px]:my-1.5 max-[359px]:py-2">
      <div className="min-w-0">
        <h2 id="home-next-title" className="font-heading text-[clamp(24px,3.4vw,48px)] leading-[1.08] font-semibold tracking-[-.02em] text-pretty max-md:text-[clamp(21px,5.6vw,26px)]">
          Ready for your next checkup?
        </h2>
        <p className="mt-2 text-sm text-(--muted) sm:text-base max-md:mt-1 max-md:text-xs">Pick a preferred time with Emma.</p>
      </div>
      <div className="col-start-2 row-span-2 row-start-1 w-full self-center [background:radial-gradient(ellipse_at_center,#63e3e526,transparent_68%)] md:row-span-1">
        <CheckupEmblem />
      </div>
      <div className="col-start-1 row-start-2 justify-self-start md:col-start-3 md:row-start-1 md:justify-self-end">
        <EmmaPlanner />
      </div>
    </section>
  );
}
