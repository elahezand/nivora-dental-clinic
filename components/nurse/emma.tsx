"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import type { NurseState } from "../../types/nurse";
import { animationAssets } from "./animation-assets";

const motionQuery = "(prefers-reduced-motion: no-preference)";
function subscribeMotion(update: () => void) {
  const media = matchMedia(motionQuery);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

function EmmaVideo({ source }: { source: string }) {
  const [ready, setReady] = useState(false);
  return <video className={`emma-video object-contain object-[center_top] absolute inset-0 w-full h-full opacity-0
        [&.ready]:opacity-100
        ${ready ? `ready` : ``}`} aria-hidden="true" muted playsInline autoPlay preload="none" onPlaying={() => setReady(true)} onError={() => setReady(false)}>
    <source src={source} type="video/webm" />
  </video>;
}

export function Emma({ state }: { state: NurseState }) {
  const allowMotion = useSyncExternalStore(subscribeMotion, () => matchMedia(motionQuery).matches, () => false);
  const clip = animationAssets[state];
  return <div className="emma-portrait book:h-[calc(100%_-_100px)] book:max-[621px]:h-[calc(100%_-_105px)] book:max-[621px]:w-[max(72%,50cqh)] book:max-[621px]:left-[28%] book:[&_img]:object-bottom book:[&_video]:object-bottom absolute w-[min(54%,790px)] h-[calc(var(--hero-stage-height)_-_31px)] top-5.5 left-[44.5%]
    [translate:-50%_0] origin-[50%_82%]
    [filter:brightness(var(--scene-portrait-brightness))_drop-shadow(0_0_14px_light-dark(transparent,#64b7f461))]
    [&_img]:object-contain [&_img]:object-[center_top] [&:has(.emma-video.ready)_img]:hidden
    max-[621px]:w-[72%] max-[621px]:left-[32%]">
    <picture>
      <source type="image/avif" media="(max-width: 700px)" srcSet="/images/nurse/emma-512.avif" />
      <source type="image/avif" srcSet="/images/nurse/emma-512.avif 512w, /images/nurse/emma-882.avif 882w" sizes="430px" />
      <Image src="/images/nurse/emma.webp" fill sizes="(max-width: 700px) 256px, 430px" quality={65} alt="Emma, Nivora Dental Clinic’s virtual nurse, wearing blue scrubs" loading="eager" fetchPriority="high" />
    </picture>
    {clip && allowMotion && <EmmaVideo key={clip} source={clip} />}
  </div>;
}
