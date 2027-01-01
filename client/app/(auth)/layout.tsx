import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Brand } from "../../components/ui/brand";
import { ThemeToggle } from "../../components/layout/theme-toggle";
import { AuthNotice } from "./notice";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return <div className="relative isolate flex min-h-dvh flex-col">
    <div aria-hidden className="auth-lounge pointer-events-none absolute inset-0 -z-10" />
    <header className="relative z-10">
      <div className="mx-auto flex w-full max-w-360 items-center justify-between gap-2 px-3 py-2 sm:px-8 sm:py-4 max-sm:[&_.brand-clinic]:hidden max-sm:[&_.brand]:text-lg max-sm:[&_.brand-icon]:w-7">
        <Brand />
        <div className="flex items-center gap-2 sm:gap-5">
          <Link href="/" className="flex min-h-11 items-center gap-1 text-xs font-semibold text-(--ink) hover:text-(--blue) sm:text-sm">
            <ArrowLeft size={16} aria-hidden /> Back to home
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </header>
    <div className="relative isolate flex flex-1 flex-col">
      <div className="grid flex-1 place-items-center">{children}</div>
      <footer className="flex flex-wrap items-center justify-center gap-x-3 px-3 pb-3 text-xs text-(--muted) sm:gap-x-5 sm:pb-5">
        <AuthNotice title="Privacy Policy">
          We use your mobile number to send a sign-in code and identify your account. Session cookies keep you signed in.
          We store device and network information with your session and link visit requests to your account.
        </AuthNotice>
        <span aria-hidden>·</span>
        <AuthNotice title="Terms of Use">
          Use your own mobile number and keep verification codes private. A visit request does not guarantee an appointment.
          This site is not an emergency service.
        </AuthNotice>
        <span aria-hidden className="max-sm:hidden">·</span>
        <span className="max-sm:w-full max-sm:text-center">© Nivora Dental Clinic</span>
      </footer>
    </div>
  </div>;
}
