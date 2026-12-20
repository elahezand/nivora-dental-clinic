"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, CircleUserRound, Menu, X } from "lucide-react";
import { Brand } from "../ui/brand";
import { ThemeToggle } from "./theme-toggle";

const links = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Our Doctors", href: "/doctors" },
  { label: "Gallery", href: "/gallery" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const menu = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 1152px)");
    const close = () => setOpen(false);
    function dismiss(event: Event) {
      if (event.target instanceof Node && !menu.current?.contains(event.target) &&
          !toggle.current?.contains(event.target)) close();
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      close();
      toggle.current?.focus();
    }
    menu.current?.querySelector("a")?.focus({ preventScroll: true });
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    desktop.addEventListener("change", close);
    window.addEventListener("popstate", close);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
      desktop.removeEventListener("change", close);
      window.removeEventListener("popstate", close);
    };
  }, [open]);

  return <header className="site-header book:[body:has(.home-overview)_&]:sticky book:top-0 book:[body:has(.home-overview)_&]:z-30
    [--blue:var(--turquoise)] [--muted:#c5e4ff] [--surface:#ffffff0d] [--control-surface:#ffffff1c]
    [--rule:#ffffff26] text-white relative z-2 [border-bottom:1px_solid_var(--rule)]
    [background:var(--home-blue-gradient)]
    [&_.brand-icon]:w-[clamp(36px,3.35vw,56px)] [&_.brand-tagline]:text-(--muted)
    min-[1152px]:max-[1280px]:[&_.brand-clinic]:hidden max-[581px]:[&_.brand-clinic]:hidden max-[351px]:[&_.brand]:text-[16px] max-[351px]:[&_.brand-icon]:w-7
    max-[351px]:[&_.brand-tagline]:hidden max-[481px]:[&_.brand-tagline]:hidden">
    <div className="max-w-420 min-h-[clamp(76px,5.7vw,96px)] py-2.5 px-[clamp(14px,3.2vw,54px)] m-auto flex justify-between
      items-center gap-[clamp(12px,1.5vw,25px)] max-[1152px]:gap-3 max-[401px]:gap-[7px] max-[401px]:px-2.5">
      <Brand showTagline />
      <nav ref={menu} id="primary-nav" data-open={open} className="site-nav max-[1152px]:motion-safe:data-[open=true]:animate-settle
          motion-safe:[&_a:hover]:-translate-y-0.5 motion-safe:[&_a]:transition-[background-color,color,translate] motion-safe:[&_a]:duration-[220ms]
        flex items-center gap-[clamp(2px,.4vw,7px)] p-1 text-[length:clamp(13px,1.02vw,16px)] font-[650]
        whitespace-nowrap [&_a]:py-[9px] [&_a]:px-[clamp(8px,.9vw,16px)] [&_a]:rounded-full
        [&_a:hover]:text-(--blue) [&_a:hover]:bg-(--control-surface) [&_[aria-current]]:text-(--blue)
        [&_[aria-current]]:bg-[#081b3438] max-[1152px]:hidden max-[1152px]:absolute
        max-[1152px]:top-[calc(100%_+_8px)] max-[1152px]:inset-x-[clamp(12px,3.2vw,30px)] max-[1152px]:p-2
        max-[1152px]:max-h-[calc(100dvh_-_100px)] max-[1152px]:overflow-y-auto max-[1152px]:overscroll-contain max-[1152px]:rounded-[18px] max-[1152px]:shadow-[0_12px_32px_#071a3833]
        max-[1152px]:data-[open=true]:[background:var(--home-blue-gradient)] max-[1152px]:data-[open=true]:grid
        max-[1152px]:data-[open=true]:gap-[3px] max-[1152px]:[&_a]:py-[11px] max-[1152px]:[&_a]:px-3.5
        max-[1152px]:[&_a]:rounded-[10px]" aria-label="Main navigation">
        {links.map(({ label, href }) => <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>)}
        <Link href="/portal" aria-current={pathname === "/portal" ? "page" : undefined}
          className="border-t border-white/20 min-[1152px]:hidden" onClick={() => setOpen(false)}>Patient portal</Link>
      </nav>
      <div className="flex items-center gap-[clamp(6px,1vw,14px)] max-[1152px]:ml-auto">
        <Link href="/portal" aria-current={pathname === "/portal" ? "page" : undefined}
          aria-label="Patient portal" title="Patient portal"
          className="hidden min-[1152px]:inline-flex items-center justify-center min-h-11 min-w-11 text-sm font-semibold hover:text-(--turquoise) aria-[current]:text-(--turquoise)">
          <CircleUserRound aria-hidden="true" size={21} className="min-[1360px]:hidden" />
          <span className="max-[1360px]:hidden">Patient portal</span>
        </Link>
        <ThemeToggle />
        <Link href="/book" className="header-book motion-safe:transition-[background-color,color,translate] motion-safe:active:scale-95 motion-safe:duration-[220ms] motion-safe:hover:-translate-y-0.5
          flex items-center gap-[9px] whitespace-nowrap py-3 px-[clamp(12px,1.25vw,21px)] rounded-[13px]
          bg-(--button-face) text-[#122d4c] text-[length:clamp(14px,1.07vw,17px)] font-[650] hover:bg-[#dceeff]
          max-[401px]:px-2 max-[401px]:text-[11px] max-[401px]:gap-[5px] max-[401px]:[&_svg]:w-4
          max-[581px]:justify-center max-[581px]:w-10.5 max-[581px]:h-10.5 max-[581px]:p-0
          max-[581px]:[&_span]:hidden" aria-label="Book Appointment" aria-current={pathname === "/book" ? "page" : undefined} onClick={() => setOpen(false)}><CalendarDays size={21} /> <span>Book Appointment</span></Link>
        <button ref={toggle} type="button" className="hidden max-[1152px]:grid max-[1152px]:place-items-center max-[1152px]:w-10.5 max-[1152px]:h-10.5
          max-[1152px]:border max-[1152px]:border-(--rule) max-[1152px]:rounded-xl max-[1152px]:bg-(--surface)
          max-[1152px]:text-(--blue) max-[401px]:w-10" aria-label={open ? "Close menu" : "Open menu"} aria-controls="primary-nav" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={20} /> : <Menu size={20} />}</button>
      </div>
    </div>
  </header>;
}
