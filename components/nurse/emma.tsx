"use client";

import { useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import type { NurseState } from "../../types/nurse";
import { animationAssets } from "./animation-assets";

function EmmaVideo({ source }: { source: string }) {
  const [ready, setReady] = useState(false);
  return <video className={`emma-video object-contain object-[center_top] absolute inset-0 w-full h-full opacity-0
        [&.ready]:opacity-100
        ${ready ? `ready` : ``}`} aria-hidden="true" muted playsInline autoPlay preload="none" onPlaying={() => setReady(true)} onError={() => setReady(false)}>
    <source src={source} type="video/webm" />
  </video>;
}

export function Emma({ state }: { state: NurseState }) {
  const reducedMotion = useReducedMotion();
  const clip = animationAssets[state];
  return <div className="emma-portrait absolute w-[min(54%,790px)] h-[calc(var(--hero-stage-height)_-_31px)] top-5.5 left-[44.5%]
    [translate:-50%_0] origin-[50%_82%]
    [filter:brightness(var(--scene-portrait-brightness))_drop-shadow(0_0_14px_light-dark(transparent,#64b7f461))]
    [&_img]:object-contain [&_img]:object-[center_top] [&:has(.emma-video.ready)_img]:hidden
    max-[621px]:w-[72%] max-[621px]:left-[32%]">
    <Image src="/images/nurse/emma.webp" fill sizes="(max-width: 700px) 260px, 430px" alt="Emma, Nivora Dental Clinic’s virtual nurse, wearing blue scrubs" preload />
    {clip && reducedMotion === false && <EmmaVideo key={clip} source={clip} />}
  </div>;
}
