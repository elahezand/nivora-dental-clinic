"use client";

import { useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import type { NurseState } from "../../types/nurse";
import { animationAssets } from "./animation-assets";

function EmmaVideo({ source }: { source: string }) {
  const [ready, setReady] = useState(false);
  return <video className={ready ? "emma-video ready" : "emma-video"} aria-hidden="true" muted playsInline autoPlay preload="none" onPlaying={() => setReady(true)} onError={() => setReady(false)}>
    <source src={source} type="video/webm" />
  </video>;
}

export function Emma({ state }: { state: NurseState }) {
  const reducedMotion = useReducedMotion();
  const clip = animationAssets[state];
  return <div className="emma-portrait">
    <Image src="/images/nurse/emma.webp" fill sizes="(max-width: 700px) 260px, 430px" alt="Emma, Nivora Dental Clinic’s virtual nurse, wearing blue scrubs" preload />
    {clip && reducedMotion === false && <EmmaVideo key={clip} source={clip} />}
  </div>;
}
