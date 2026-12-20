import Image from "next/image";
import styles from "./scanner.module.css";

function Housing({ part }: { part: string }) {
  return <div className={`${styles.housing} ${part}`}>
    <span /><span /><span /><span /><span /><span />
  </div>;
}

export function DentalScanner() {
  return <div className={styles.scanner}>
    <div className={styles.scene} role="img" aria-label="A 3D dental scanner rotates around a model head">
      <Image src="/images/clinic/scanner-base.webp" width={1254} height={1254} sizes="(max-width: 400px) 90vw, (max-width: 760px) 360px, 440px" alt="" />
      <div className={styles.rotor} aria-hidden="true">
        <Housing part={styles.beam} />
        <Housing part={styles.source} />
        <Housing part={styles.detector} />
      </div>
    </div>
  </div>;
}
