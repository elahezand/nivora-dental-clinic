import Image from "next/image";
import styles from "./denture-showcase.module.css";

export function DentureShowcase() {
  return (
    <div className={styles.showcase}>
      <div className={styles.halo} aria-hidden="true">
        <svg viewBox="0 0 240 240" className={styles.haloRing} fill="none">
          <circle
            cx="120"
            cy="120"
            r="110"
            stroke="currentColor"
            strokeOpacity="0.16"
            strokeWidth="1.25"
            className="text-(--blue)"
          />
          <circle
            cx="120"
            cy="120"
            r="98"
            stroke="currentColor"
            strokeOpacity="0.24"
            strokeWidth="1.25"
            strokeDasharray="6 10"
            strokeLinecap="round"
            className="text-(--blue)"
          />
          <circle cx="120" cy="10" r="3.5" fill="#38bdf8" />
          <circle cx="120" cy="230" r="2.5" fill="currentColor" fillOpacity="0.45" className="text-(--blue)" />
        </svg>
      </div>
      <div className={styles.shadow} aria-hidden="true" />
      <div className={styles.stage}>
        <Image
          src="/images/clinic/dentures.webp"
          width={1536}
          height={1024}
          sizes="(max-width: 680px) 220px, 290px"
          alt="Upper and lower full dentures"
        />
        <div className={styles.scanGlow} aria-hidden="true" />
      </div>
    </div>
  );
}
