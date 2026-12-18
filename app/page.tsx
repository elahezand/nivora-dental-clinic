import { ClinicOverview } from "../components/home/clinic-overview";
import { Hero } from "../components/home/hero";
import { HomeMotion } from "../components/home/home-motion";
import "../components/home/home-motion.css";

export default function Home() {
  return <>
    <Hero />
    <ClinicOverview />
    <HomeMotion />
  </>;
}
