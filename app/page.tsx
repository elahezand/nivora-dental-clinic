import { ClinicOverview } from "../components/home/clinic-overview";
import { Hero } from "../components/home/hero";
import { HomeMotion } from "../components/home/home-motion";
import styles from "../components/home/home-motion.module.css";

export default function Home() {
  return <div className={`${styles.motion} contents`}>
    <svg id="page-fold" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none"
      className="pointer-events-none fixed left-0 z-20 hidden w-full">
      <defs>
        <linearGradient id="paper" x1="0" x2="1" y1=".3" y2=".7">
          <stop stopColor="#64819d" />
          <stop offset=".18" stopColor="#afd3dc" />
          <stop offset=".52" stopColor="#edf7ff" />
          <stop offset=".72" stopColor="#fff" />
          <stop offset="1" stopColor="#88a8c3" />
        </linearGradient>
      </defs>
      <polygon id="page-cover" fill="var(--section-base)" />
      <polygon id="page-back" fill="url(#paper)" />
      <polyline id="page-edge" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth=".12" />
    </svg>
    <Hero />
    <ClinicOverview />
    <HomeMotion />
  </div>;
}
