"use client";

import { useSelectedLayoutSegment } from "next/navigation";
import type { ReactNode } from "react";

const standalone = new Set(["(auth)", "portal", "portal-preview", "dashboard"]);

export function SiteChrome({ children }: { children: ReactNode }) {
  return standalone.has(useSelectedLayoutSegment() ?? "") ? null : children;
}
