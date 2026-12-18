import styles from "./running-tooth.module.css";

function Leg({ far = false }: { far?: boolean }) {
  return <g className={far ? styles.farLeg : styles.leg}>
    <path d="M66 65l5 11-7 12" stroke={far ? "#9cc7ec" : "#eefaff"} strokeWidth="5" fill="none" />
    <g className={styles.shoe}>
      <path d="M60 86q5 2 9 0l9 4q4 2 1 5H59q-2-4 1-9" fill={far ? "#178bb7" : "#40d8f6"} />
      <path d="M59 94h20m-9-5 1-2m3 4 1-2" stroke="white" strokeWidth="2" />
    </g>
  </g>;
}

export function RunningTooth() {
  return <div className={styles.track} aria-hidden="true">
    <svg className={styles.candy} viewBox="0 0 64 48">
      <path d="M22 24 4 9 6 25 2 38ZM42 24 60 9 58 25 62 38Z" fill="#ffb797" />
      <circle cx="32" cy="24" r="17" fill="#ff778e" />
      <path d="M19 30Q28 29 31 10M32 38Q35 21 45 19" fill="none" stroke="#fff4dd" strokeWidth="5" strokeLinecap="round" />
    </svg>
    <svg className={styles.calendar} viewBox="0 0 48 48" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="7" width="42" height="38" rx="8" fill="#eefaff" />
      <path d="M3 18V14Q3 7 11 7H37Q45 7 45 14V18Z" fill="#55c9f5" />
      <path d="M14 4V11M34 4V11" stroke="#fff" strokeWidth="4" />
      <path className={styles.check} d="M15 31l6 6 13-13" stroke="#087e75" strokeWidth="4" />
    </svg>
    <svg className={styles.runner} viewBox="0 0 124 108" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <radialGradient id="enamel" cx="65%" cy="28%" r="80%">
          <stop offset=".35" stopColor="white" />
          <stop offset=".8" stopColor="#d0edff" />
          <stop offset="1" stopColor="#8cb9e6" />
        </radialGradient>
      </defs>
      <ellipse cx="65" cy="99" rx="29" ry="3" fill="#061a34" opacity=".48" />
      <g className={styles.running}>
        <path className={styles.trail} d="M7 43h24M16 52h12M3 62h33" stroke="#90dfff" strokeWidth="2.4" />
        <Leg far />
        <Leg />
      </g>
      <g className={styles.arrived}>
        <path d="M55 66v24m22-24v24" stroke="#e1f4ff" strokeWidth="5" />
        <path d="M54 91h10m12 0h10" stroke="#40d8f6" strokeWidth="9" />
      </g>
      <g className={styles.body}>
        <path className={styles.arm} d="M84 55q16 12 23-10" stroke="#c6e7ff" strokeWidth="5" />
        <circle cx="107" cy="44" r="6" fill="#e1f4ff" />
        <path d="M66 21C48 9 32 22 38 41c3 9 6 10 7 19 2 15 10 19 15 8 4-10 7-11 10-1 4 13 13 9 16-6 2-12 11-19 10-30-1-14-14-18-30-10Z" fill="url(#enamel)" stroke="#effaff" strokeWidth="1.5" />
        <path d="M50 24q-6 2-6 9" stroke="white" strokeWidth="4" />
        <g fill="#102743">
          <ellipse cx="66" cy="39" rx="3.1" ry="5" />
          <ellipse cx="85" cy="38" rx="3" ry="5" />
          <path className={styles.running} d="M71 55c0-10 12-10 12-1q-6-2-12 1" />
          <path className={styles.arrived} d="M67 49q9 15 18-1Z" />
        </g>
        <path className={styles.running} d="M60 32l7-4m16-1 6 3" stroke="#21436a" strokeWidth="2.6" />
        <path d="M57 47h4m26-1h2" stroke="#ffafa7" strokeWidth="3" />
        <path className={styles.arm} d="M49 51Q32 43 29 65" stroke="#effaff" strokeWidth="5" />
        <circle cx="29" cy="65" r="6" fill="#fff" />
        <path className={styles.drop} d="M35 25Q23 24 24 18q3-7 11 7M43 16q-9-7-4-10 5-2 4 10" fill="#5edffe" />
      </g>
    </svg>
  </div>;
}
