import { ClinicOverview } from "../components/home/clinic-overview";
import { Hero } from "../components/home/hero";
import { HomeMotion } from "../components/home/home-motion";
import styles from "../components/home/home-motion.module.css";

export default function Home() {
  return <div className={`${styles.motion} contents`}>
    <Hero />
    <ClinicOverview />
    <HomeMotion />
  </div>;
}
