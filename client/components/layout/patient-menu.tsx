"use client";

import Link from "next/link";
import { ChevronDown, CircleUserRound } from "lucide-react";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { AUTH_COOKIES, ROUTES } from "../../utils/constant";

function subscribe(notify: () => void) {
  window.addEventListener("focus", notify);
  window.addEventListener("pageshow", notify);
  window.addEventListener("nivora:session-expired", notify);
  window.cookieStore?.addEventListener("change", notify);
  return () => {
    window.removeEventListener("focus", notify);
    window.removeEventListener("pageshow", notify);
    window.removeEventListener("nivora:session-expired", notify);
    window.cookieStore?.removeEventListener("change", notify);
  };
}

function readFlag() {
  const prefix = AUTH_COOKIES.LOGGED_IN + "=";
  return document.cookie.split("; ").find(item => item.startsWith(prefix))?.slice(prefix.length) ?? "";
}

export function usePatientLinks() {
  const flag = useSyncExternalStore(subscribe, readFlag, () => "");
  const signedIn = flag === "1" || flag === "admin";
  return [
    signedIn
      ? { label: "My account", href: ROUTES.ACCOUNT }
      : { label: "Sign in", href: ROUTES.LOGIN },
    ...(flag === "admin" ? [{ label: "Administration", href: ROUTES.ADMIN }] : []),
  ];
}

type Props = { links: ReturnType<typeof usePatientLinks>; pathname: string };

export function PatientMenu({ links, pathname }: Props) {
  const [account, ...more] = links;
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const element = menu.current;
    if (!element) return;
    const dismiss = (event: Event) => {
      if (element.open && event.target instanceof Node && !element.contains(event.target)) element.open = false;
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [more.length]);

  return <div className="hidden min-[1152px]:flex items-center rounded-full border border-white/20 bg-white/5">
    <Link href={account.href} prefetch={false} aria-label={account.label} title={account.label}
      aria-current={pathname === account.href ? "page" : undefined}
      className="header-portal flex min-h-11 min-w-11 items-center justify-center gap-2 px-3 text-sm font-semibold hover:text-(--turquoise) aria-[current]:text-(--turquoise)">
      <CircleUserRound aria-hidden size={19} />
      <span className="max-[1360px]:hidden">{account.label}</span>
    </Link>
    {more.length > 0 && <details ref={menu} className="group relative" onKeyDown={event => {
      if (event.key === "Escape") {
        event.currentTarget.open = false;
        event.currentTarget.querySelector("summary")?.focus();
      }
    }}>
      <summary aria-label="Patient links" data-active={more.some(item => item.href === pathname)}
        className="flex min-h-11 w-10 cursor-pointer list-none items-center justify-center rounded-full hover:bg-white/10 data-[active=true]:text-(--turquoise) [&::-webkit-details-marker]:hidden">
        <ChevronDown aria-hidden size={18} className="motion-safe:transition-transform group-open:rotate-180" />
      </summary>
      <nav aria-label="Patient navigation" className="absolute top-full right-0 mt-3 grid w-56 rounded-2xl border border-white/20 bg-[#142e4a] p-2 text-sm font-semibold shadow-xl">
        {more.map(({ href, label }) => <Link key={href} href={href} prefetch={false}
          onClick={() => { if (menu.current) menu.current.open = false; }}
          aria-current={pathname === href ? "page" : undefined}
          className="rounded-xl px-4 py-3 hover:bg-white/10 aria-[current]:text-(--turquoise)">{label}</Link>)}
      </nav>
    </details>}
  </div>;
}
