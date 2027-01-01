import { ClinicOverview } from "../../components/home/clinic-overview";
import { Hero } from "../../components/home/hero";
import { HomeMotion } from "../../components/home/home-motion";
import { PageIndicator } from "../../components/home/page-indicator";
import styles from "../../components/home/home-motion.module.css";

export default function Home() {
  return <div className={`${styles.motion} contents`}>
    <svg id="page-fold" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none"
      className="pointer-events-none fixed left-0 z-20 hidden w-full [clip-path:inset(0)]">
      <defs>
        <linearGradient id="paper" x1="0" x2="1" y1=".3" y2=".7">
          <stop stopColor="#8096ae" />
          <stop offset=".35" stopColor="#dce8f2" />
          <stop offset=".68" stopColor="#edf4f9" />
          <stop offset="1" stopColor="#8294a8" />
        </linearGradient>
        <linearGradient id="paper-shadow" x1="0" x2="1" y1="0" y2="0">
          <stop stopColor="#081627" stopOpacity=".48" />
          <stop offset="1" stopColor="#081627" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon id="page-shadow" fill="url(#paper-shadow)" />
      <polygon id="page-back" fill="url(#paper)" />
      <polyline id="page-edge" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth=".12" />
    </svg>
    <Hero />
    <ClinicOverview />
    <PageIndicator />
    <HomeMotion />
  </div>;
}
