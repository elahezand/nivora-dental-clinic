import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Sign in", robots: { index: false } };

export default function LoginPage() {
  return <section aria-labelledby="login-title" className="relative isolate grid min-h-[calc(100svh_-_var(--nav-height))] place-items-center overflow-hidden px-4 pt-20 pb-9 sm:pt-24 sm:pb-14">
    <svg aria-hidden viewBox="0 0 1440 800" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 -z-10 size-full">
      <path d="M0 350 Q720 -25 1440 350 V800 H0Z" fill="#f7f2ea" className="login-arch" />
      <path d="M0 326 Q720 -49 1440 326" fill="none" vectorEffect="non-scaling-stroke" stroke="#dbcdb8" className="login-arch-line" />
    </svg>
    <div className="relative isolate w-full min-w-0 max-w-[484px] rounded-[28px] border border-(--bubble-border) bg-(--surface) px-6 pt-16 pb-5 shadow-[0_20px_65px_-32px_#102d4e40] sm:px-12 sm:pt-20 sm:pb-7">
      <div aria-hidden className="pointer-events-none absolute top-0 left-1/2 grid size-24 -translate-1/2 place-items-center rounded-full bg-[light-dark(#f7f2ea,#20304a)] ring-[6px] ring-(--surface) sm:size-28">
        <Image src="/images/clinic/porcelain-molar.webp" width={104} height={104} alt="" priority
          className="size-[88%] rotate-12 drop-shadow-[0_7px_5px_#132d4c26] motion-safe:animate-[molar-float_5s_ease-in-out_infinite]" />
      </div>
      <p className="mb-3 text-center text-lg tracking-tight text-(--blue)"><strong>Nivora</strong> Dental Clinic</p>
      <LoginForm />
      <Link href="/" className="mx-auto mt-4 flex min-h-11 w-fit items-center gap-1 text-sm font-semibold text-(--muted) hover:text-(--blue)">
        <ChevronLeft size={16} aria-hidden /> Back to home
      </Link>
    </div>
  </section>;
}
