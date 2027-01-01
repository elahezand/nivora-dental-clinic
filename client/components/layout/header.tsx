"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, ChevronDown, Menu, X } from "lucide-react";
import { Brand } from "../ui/brand";
import { PatientMenu, usePatientLinks } from "./patient-menu";
import { ThemeToggle } from "./theme-toggle";

const headerFrame = `pointer-events-none absolute inset-x-[clamp(8px,2.4vw,36px)] inset-y-1.5 mx-auto
  max-w-410 rounded-[14px] min-[1152px]:rounded-[18px]`;

const bookingButton = `header-book inline-flex min-h-11 shrink-0 items-center justify-center gap-2
  rounded-full bg-(--button-face) px-4.5 text-sm font-bold text-[#142e4a]
  shadow-[0_6px_16px_-6px_#04112466] hover:bg-[#e5f1ed]
  motion-safe:transition-all motion-safe:duration-200 motion-safe:hover:-translate-y-0.5
  max-[581px]:px-3.5 max-[581px]:text-[13px] max-[351px]:px-2.5`;

const links = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const exploreLinks = [
  { label: "Our Doctors", href: "/doctors" },
  { label: "Articles", href: "/articles" },
  { label: "Gallery", href: "/gallery" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [atTop, setAtTop] = useState(true);
  const pathname = usePathname();
  const patientLinks = usePatientLinks();

  const menu = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const explore = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const group = explore.current;
    if (!group) return;
    group.open = false;
    function dismiss(event: Event) {
      if (group && event.target instanceof Node && !group.contains(event.target)) group.open = false;
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [pathname, open]);

  useEffect(() => {
    if (pathname !== "/") return;
    const update = () => setAtTop(window.scrollY <= 2);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 1152px)");
    const close = () => setOpen(false);
    function dismiss(event: Event) {
      if (event.target instanceof Node && !menu.current?.contains(event.target) &&
          !toggle.current?.contains(event.target)) close();
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape" || event.defaultPrevented) return;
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

  return <header data-hero-overlay={pathname === "/" && atTop && !open}
    className="site-header sticky top-0 z-30 isolate bg-(--page)
    data-[hero-overlay=true]:bg-transparent
    [--blue:var(--turquoise)] [--muted:#d6eeeb] [--surface:#ffffff12] [--control-surface:#ffffff21]
    [--rule:#ffffff2b] border-b border-transparent text-white
    [&_.brand-icon]:w-[clamp(36px,3.35vw,52px)] [&_.brand-tagline]:text-(--muted)
    min-[1152px]:max-[1280px]:[&_.brand-clinic]:hidden max-[581px]:[&_.brand-clinic]:hidden max-[411px]:[&_.brand-icon]:hidden max-[411px]:[&_.brand]:text-base max-[351px]:[&_.brand]:text-[16px] max-[351px]:[&_.brand-icon]:w-7
    max-[351px]:[&_.brand-tagline]:hidden max-[481px]:[&_.brand-tagline]:hidden">
    <div aria-hidden="true" data-header-shell className={`${headerFrame} -z-1 border border-white/20 bg-[#142e4a]/90 backdrop-blur-xl ring-1 ring-white/10 shadow-[0_10px_28px_-8px_#04122666]`} />
    <div className="relative z-10 max-w-420 min-h-[clamp(76px,5.7vw,94px)] py-2.5 px-[clamp(22px,4vw,64px)] m-auto flex justify-between
      items-center gap-[clamp(12px,1.5vw,25px)] max-[1152px]:gap-3 max-[411px]:gap-1 max-[411px]:px-3.5">
      <Brand showTagline />
      <nav ref={menu} id="primary-nav" data-open={open} className="site-nav max-[1152px]:motion-safe:data-[open=true]:animate-settle
          motion-safe:[&_a:hover]:-translate-y-0.5 motion-safe:[&_a]:transition-[background-color,color,translate] motion-safe:[&_a]:duration-[220ms]
        flex items-center gap-[clamp(2px,.35vw,6px)] p-1 text-[length:clamp(13px,1vw,15.5px)] font-[600]
        whitespace-nowrap [&_a]:py-[9px] [&_a]:px-[clamp(9px,.95vw,16px)] [&_a]:rounded-full
        [&_a:hover]:text-(--blue) [&_a:hover]:bg-(--control-surface) [&_[aria-current]]:text-(--blue)
        max-[1152px]:hidden max-[1152px]:absolute
        max-[1152px]:top-[calc(100%_+_10px)] max-[1152px]:inset-x-[clamp(12px,3.2vw,30px)] max-[1152px]:p-2.5
        max-[1152px]:max-h-[calc(100dvh_-_100px)] max-[1152px]:overflow-y-auto max-[1152px]:overscroll-contain max-[1152px]:rounded-[14px] max-[1152px]:border max-[1152px]:border-white/20 max-[1152px]:shadow-[0_18px_38px_-10px_#071a3866]
        max-[1152px]:data-[open=true]:[background:var(--home-blue-gradient)] max-[1152px]:data-[open=true]:grid
        max-[1152px]:data-[open=true]:gap-[3px] max-[1152px]:[&_a]:py-[11px] max-[1152px]:[&_a]:px-3.5
        max-[1152px]:[&_a]:rounded-[12px] max-[1152px]:[&_a]:text-[15px]" aria-label="Main navigation">
        {links.map(({ label, href }) => <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>)}
        <details ref={explore} className="group relative" onKeyDown={event => {
          if (event.key !== "Escape" || !event.currentTarget.open) return;
          event.preventDefault();
          event.currentTarget.open = false;
          event.currentTarget.querySelector("summary")?.focus();
        }}>
          <summary className="flex cursor-pointer list-none items-center gap-1.5 rounded-full px-[clamp(9px,.95vw,16px)] py-[9px] hover:bg-(--control-surface) group-open:text-(--blue) data-[active=true]:text-(--blue) max-[1152px]:justify-between max-[1152px]:px-3.5 max-[1152px]:py-[11px] max-[1152px]:text-[15px] [&::-webkit-details-marker]:hidden"
            data-active={exploreLinks.some(({ href }) => pathname === href || pathname.startsWith(href + "/"))}>
            Explore <ChevronDown size={16} aria-hidden className="motion-safe:transition-transform group-open:rotate-180" />
          </summary>
          <div className="grid gap-1 rounded-2xl p-2 max-[1152px]:ml-3 max-[1152px]:bg-black/10 min-[1152px]:absolute min-[1152px]:right-0 min-[1152px]:top-full min-[1152px]:mt-3 min-[1152px]:w-48 min-[1152px]:border min-[1152px]:border-white/20 min-[1152px]:bg-[#142e4a] min-[1152px]:shadow-xl">
            {exploreLinks.map(({ label, href }) => <Link key={href} href={href}
              aria-current={pathname === href ? "page" : undefined} onClick={() => {
                if (explore.current) explore.current.open = false;
                setOpen(false);
              }}>{label}</Link>)}
          </div>
        </details>
        {patientLinks.map(({ href, label }, index) => (
          <Link key={href} href={href} prefetch={false} aria-current={pathname === href ? "page" : undefined}
            className={index === 0 ? "min-[1152px]:hidden border-t border-white/20" : "min-[1152px]:hidden"} onClick={() => setOpen(false)}>
            {label}
          </Link>
        ))}
      </nav>
      <div className="flex items-center gap-[clamp(6px,1vw,14px)] max-[1152px]:ml-auto">
        <PatientMenu links={patientLinks} pathname={pathname} />
        <ThemeToggle />
        <Link href="/book" className={bookingButton} aria-current={pathname === "/book" ? "page" : undefined}
          onClick={() => setOpen(false)}>
          <CalendarDays size={18} aria-hidden="true" className="max-[581px]:hidden" />
          Request a visit
        </Link>
        <button ref={toggle} type="button" className="hidden max-[1152px]:grid max-[1152px]:place-items-center max-[1152px]:w-10.5 max-[1152px]:h-10.5
          max-[1152px]:border max-[1152px]:border-(--rule) max-[1152px]:rounded-full max-[1152px]:bg-(--surface)
          max-[1152px]:text-(--blue) max-[401px]:w-10" aria-label={open ? "Close menu" : "Open menu"} aria-controls="primary-nav" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={20} /> : <Menu size={20} />}</button>
      </div>
    </div>
  </header>;
}
