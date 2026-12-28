"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export function FooterPage({ panel, children }: { panel: ReactNode; children: ReactNode }) {
  const pathname = usePathname();
  if (pathname !== "/") return children;

  return (
    <div className="footer-page relative isolate grid grid-rows-[auto_1fr] bg-(--footer-base) book:min-h-[var(--scene-height)]">
      {panel}
      {children}
    </div>
  );
}
