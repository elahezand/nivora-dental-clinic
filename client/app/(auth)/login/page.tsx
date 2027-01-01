import type { Metadata } from "next";
import Image from "next/image";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Sign in", robots: { index: false } };

export default function LoginPage() {
  return <section aria-labelledby="login-title" className="w-full px-4 pt-16 pb-5 sm:pt-20 sm:pb-8 [@media(max-height:640px)]:pt-12 [@media(max-height:640px)]:pb-1">
    <div className="auth-sign relative isolate mx-auto w-full min-w-0 max-w-[484px] bg-(--surface) px-6 pt-16 pb-5 sm:px-12 sm:pt-20 sm:pb-7 [@media(max-height:640px)]:pt-12 [@media(max-height:640px)]:pb-3 [@media(max-height:640px)]:[&_form]:gap-3">
      <div aria-hidden className="auth-lamp pointer-events-none absolute top-0 left-1/2 grid size-24 -translate-1/2 place-items-center rounded-full bg-[light-dark(#f7f2ea,#20304a)] sm:size-28 [@media(max-height:640px)]:size-20">
        <Image src="/images/clinic/porcelain-molar.webp" width={104} height={104} alt="" priority
          className="size-[88%] rotate-12 drop-shadow-[0_7px_5px_#132d4c26] motion-safe:animate-[molar-float_5s_ease-in-out_infinite]" />
      </div>
      <p className="mb-3 text-center text-xs font-semibold uppercase tracking-[0.16em] text-(--blue)">Patient portal</p>
      <LoginForm />
    </div>
  </section>;
}
