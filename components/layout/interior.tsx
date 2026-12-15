import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export function Interior({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return <section className="interior">
    <div className="interior-intro">
      <Link href="/" className="back-link"><ArrowLeft size={16} /> Home</Link>
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
    {children}
  </section>;
}
