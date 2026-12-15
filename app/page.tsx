import { ClinicOverview } from "../components/home/clinic-overview";
import { Hero } from "../components/home/hero";
import { Treatments } from "../components/home/treatments";

export default function Home() {
  return <>
    <Hero />
    <Treatments />
    <ClinicOverview />
  </>;
}
