export function CheckupEmblem() {
  return (
    <svg aria-hidden="true" viewBox="0 0 240 104" fill="none" stroke="currentColor"
      strokeLinecap="round" strokeLinejoin="round"
      className="mx-auto w-full max-w-60 text-[#c5e4ff] max-[781px]:max-w-44">
      <g strokeWidth=".9">
        <circle cx="120" cy="52" r="45" opacity=".4" />
        <path d="M80 42a41.25 41.25 0 0 1 80 0M80 62a41.25 41.25 0 0 0 80 0" />
        <path d="M9 52h53m116 0h53M31 48h25m128 0h25M31 56h25m128 0h25" opacity=".65" />
        <path d="m62 52 5-3 5 3-5 3zM168 52l5-3 5 3-5 3z" fill="currentColor" />
      </g>
      <path strokeWidth="2" stroke="#f4faff" fill="#e8f5ff" fillOpacity=".07"
        d="M120 28c-7-2-13-6-20 0-8 7-4 17 0 25 3 7 3 18 10 24
           5 4 4-9 6-15 2-8 6-8 8 0 2 6 1 19 6 15 7-6 7-17 10-24
           4-8 8-18 0-25-7-6-13-2-20 0Z" />
      <path strokeWidth="1.3" d="M102 41q-1-9 7-10m3-5q9 5 16 6m4 35q3-8 3-14" />
      <circle cx="120" cy="52" r="45" pathLength="100" strokeDasharray="16 84"
        className="origin-center stroke-white motion-safe:animate-[spin_12s_linear_infinite] motion-reduce:hidden" />
    </svg>
  );
}
