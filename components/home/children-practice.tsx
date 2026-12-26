import { useId } from "react";

function ToothFriends({ id }: { id: string }) {
  return <svg aria-hidden="true" viewBox="12 4 336 166" className="mx-auto h-full w-full max-w-112 overflow-visible min-[900px]:max-w-140">
    <defs>
      <linearGradient id={id + "-warm"} x2=".8" y2="1">
        <stop stopColor="#fffdf7" />
        <stop offset=".55" stopColor="#fffdfc" />
        <stop offset="1" stopColor="#cadde9" />
      </linearGradient>
      <linearGradient id={id + "-cool"} x2=".85" y2="1">
        <stop stopColor="#f9fefc" />
        <stop offset=".5" stopColor="#eaf7fa" />
        <stop offset="1" stopColor="#b8d9e8" />
      </linearGradient>
      <path id={id + "-molar"}
        d="M-8-56C-17-59-25-68-39-66-65-64-74-42-65-17c5 13 12 20 15 36 4 18 10 49 23 52 13 3 16-20 19-34 2-9 12-10 15-1 6 17 7 36 19 36 16 0 21-34 25-52 3-17 11-26 17-41 10-24-3-43-22-46-19-4-28 8-39 11-5 2-10 1-15 0Z" />
      <path id={id + "-little-tooth"}
        d="M-5-58C-17-60-25-70-42-65-63-60-69-38-61-17c7 19 12 25 15 46 4 24 10 41 20 41 13 0 14-34 25-37 11-3 13 37 25 38 12 1 19-20 22-42 3-20 12-33 16-48 7-26-2-46-23-48-14-1-27 10-37 10-3 0-4 0-7-1Z" />
      <g id={id + "-details"} fill="none" strokeLinecap="round">
        <path d="M-49-30c0-10 7-20 18-23M-57-18l1 5" stroke="#fff" strokeWidth="5" />
        <path d="M49 6c-4 11-4 26-10 37-3 8-6 15-10 17" stroke="#9ebacb" strokeWidth="2.7" opacity=".48" />
      </g>
      <g id={id + "-smile"}>
        <ellipse cx="-19" cy="-13" rx="4.8" ry="6" fill="#21435b" /><ellipse cx="19" cy="-13" rx="4.8" ry="6" fill="#21435b" />
        <circle cx="-17.5" cy="-15" r="1.4" fill="#fff" /><circle cx="20.5" cy="-15" r="1.4" fill="#fff" />
        <path d="M-8-4q8 10 16 0" fill="none" stroke="#21435b" strokeWidth="3.1" strokeLinecap="round" />
      </g>
      <g id={id + "-laugh"}>
        <path d="M-25-12q6-9 12 0m26 0q6-9 12 0" fill="none" stroke="#21435b" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M-14-4q14 3 28-1C13 15-11 18-14-4Z" fill="#21435b" />
        <path d="M-6 8q6-5 13 0Q0 15-6 8Z" fill="#eeaaa0" />
      </g>
    </defs>
    <ellipse cx="180" cy="146" rx="116" ry="11" fill="currentColor" opacity=".1" />
    <g fill="currentColor" opacity=".7">
      <path d="M51 63q-16 6-17 21M44 52q-20 7-24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M235 12h25a11 11 0 0 1 0 22h-11l-8 7v-7h-6a11 11 0 0 1 0-22Z" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="240" cy="23" r="1.5" /><circle cx="247" cy="23" r="1.5" /><circle cx="254" cy="23" r="1.5" />
    </g>
    <g className="opacity-0 motion-safe:animate-[kids-giggle_4s_steps(1)_infinite]">
      <path d="M181 24q8-15 18-7 8 7-18 25-25-18-17-25 9-8 17 7Z" fill="#e59896" />
      <path d="m58 39 3 9 9 3-9 3-3 9-3-9-9-3 9-3Zm245 33 3 7 7 3-7 3-3 7-3-7-7-3 7-3Z" fill="#c69342" />
    </g>
    {[
      { x: 115, y: 94, scale: .88, side: 1, shell: "-molar", enamel: "-warm" },
      { x: 239, y: 104, scale: .72, side: -1, shell: "-little-tooth", enamel: "-cool" },
    ].map(({ x, y, scale, side, shell, enamel }) =>
      <g key={x} transform={`translate(${x} ${y}) scale(${scale})`}>
        <g className={`motion-safe:animate-[kids-bump_4s_ease-in-out_infinite] ${side === 1 ? "[--side:1]" : "[--side:-1]"}`}>
          <use href={"#" + id + shell} fill={`url(#${id}${enamel})`} stroke="#527793" strokeWidth="1.9" />
          <use href={"#" + id + "-details"} />
          <ellipse cx="-33" cy="1" rx="8" ry="3.6" fill="#f3b4ac" opacity=".72" />
          <ellipse cx="33" cy="1" rx="8" ry="3.6" fill="#f3b4ac" opacity=".72" />
          <use href={"#" + id + "-smile"} className="motion-safe:animate-[kids-grin_4s_steps(1)_infinite]" />
          <use href={"#" + id + "-laugh"} className="opacity-0 motion-safe:animate-[kids-giggle_4s_steps(1)_infinite]" />
        </g>
      </g>
    )}
  </svg>;
}

export function ChildrenPractice() {
  const id = useId();

  return <div className="mx-auto w-full max-w-122 min-[900px]:max-w-152">
    <div className="relative isolate grid h-[clamp(185px,49vw,258px)] w-full place-items-center text-(--blue) max-[359px]:h-39
      max-[359px]:[@media(max-height:600px)]:h-30 md:h-[clamp(235px,39dvh,344px)]
      before:absolute before:inset-[7%_9%_5%] before:-z-1 before:rounded-[49%_51%_42%_58%_/56%_48%_52%_44%]
      before:border before:border-(--rule) before:bg-[radial-gradient(ellipse_at_52%_60%,var(--surface-tint),var(--surface-soft)_74%)]
      after:pointer-events-none after:absolute after:inset-[12%_12%_10%] after:-z-1 after:rounded-[47%_53%_48%_52%] after:border after:border-(--rule)/60">
      <ToothFriends id={id} />
    </div>
  </div>;
}
