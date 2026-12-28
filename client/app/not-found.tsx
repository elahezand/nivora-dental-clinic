import { interiorLink } from "../components/ui/classes";
import Link from "next/link";
import { Interior } from "../components/layout/interior";

export default function NotFound() {
  return <Interior title="Page not found" description="Find dental services or start again from the home page.">
    <div className="flex flex-wrap items-center gap-5">
      <Link className="action-primary" href="/services">Explore services</Link>
      <Link className={interiorLink} href="/">Return home</Link>
    </div>
  </Interior>;
}
