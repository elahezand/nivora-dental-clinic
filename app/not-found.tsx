import { interiorLink } from "../components/ui/classes";
import Link from "next/link";
import { Interior } from "../components/layout/interior";

export default function NotFound() {
  return <Interior title="Page not found" description="Find dental services or start again from the home page.">
    <Link className={interiorLink} href="/services">Explore services</Link>
  </Interior>;
}
