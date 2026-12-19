"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, Menu, X } from "lucide-react";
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

  return <header className="site-header [--blue:#c2e3ff] [--muted:#d2e4f7] [--surface:#ffffff0d] [--control-surface:#ffffff1c]
    [--rule:#ffffff26] text-white relative z-2 [border-bottom:1px_solid_var(--rule)]
    [background:var(--home-blue-gradient)]
    [&_.brand-icon]:w-[clamp(36px,3.35vw,56px)] [&_.brand-tagline]:text-(--muted)
    max-[581px]:[&_.brand-clinic]:hidden max-[351px]:[&_.brand]:text-[16px] max-[351px]:[&_.brand-icon]:w-7
    max-[351px]:[&_.brand-tagline]:hidden max-[481px]:[&_.brand-tagline]:hidden">
    <div className="max-w-420 min-h-[clamp(76px,5.7vw,96px)] py-2.5 px-[clamp(14px,3.2vw,54px)] m-auto flex justify-between
      items-center gap-[clamp(12px,1.5vw,25px)] max-[1025px]:gap-3 max-[401px]:gap-[7px] max-[401px]:px-2.5">
      <Brand showTagline />
      <nav id="primary-nav" data-open={open} className="site-nav max-[1025px]:motion-safe:data-[open=true]:animate-settle
          motion-safe:[&_a:hover]:-translate-y-0.5 motion-safe:[&_a]:transition-[background-color,color,translate] motion-safe:[&_a]:duration-[220ms]
        flex items-center gap-[clamp(2px,.4vw,7px)] p-1 text-[length:clamp(13px,1.02vw,16px)] font-[650]
        whitespace-nowrap [&_a]:py-[9px] [&_a]:px-[clamp(8px,.9vw,16px)] [&_a]:rounded-full
        [&_a:hover]:text-(--blue) [&_a:hover]:bg-(--control-surface) [&_[aria-current]]:text-(--blue)
        [&_[aria-current]]:bg-(--control-surface) max-[1025px]:hidden max-[1025px]:absolute
        max-[1025px]:top-[calc(100%_+_8px)] max-[1025px]:inset-x-[clamp(12px,3.2vw,30px)] max-[1025px]:p-2
        max-[1025px]:rounded-[18px] max-[1025px]:shadow-[0_12px_32px_#071a3833]
        max-[1025px]:data-[open=true]:[background:var(--home-blue-gradient)] max-[1025px]:data-[open=true]:grid
        max-[1025px]:data-[open=true]:gap-[3px] max-[1025px]:[&_a]:py-[11px] max-[1025px]:[&_a]:px-3.5
        max-[1025px]:[&_a]:rounded-[10px]" aria-label="Main navigation">
        {links.map(({ label, href }) => <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>)}
      </nav>
      <div className="flex items-center gap-[clamp(6px,1vw,14px)] max-[1025px]:ml-auto">
        <ThemeToggle />
        <Link href="/book" className="header-book motion-safe:transition-[background-color,color,translate] motion-safe:active:scale-95 motion-safe:duration-[220ms] motion-safe:hover:-translate-y-0.5
          flex items-center gap-[9px] whitespace-nowrap py-3 px-[clamp(12px,1.25vw,21px)] rounded-[13px]
          bg-(--button-face) text-[#122d4c] text-[length:clamp(14px,1.07vw,17px)] font-[650] hover:bg-[#dceeff]
          max-[401px]:px-2 max-[401px]:text-[11px] max-[401px]:gap-[5px] max-[401px]:[&_svg]:w-4
          max-[581px]:justify-center max-[581px]:w-10.5 max-[581px]:h-10.5 max-[581px]:p-0
          max-[581px]:[&_span]:hidden" aria-label="Book Appointment" aria-current={pathname === "/book" ? "page" : undefined} onClick={() => setOpen(false)}><CalendarDays size={21} /> <span>Book Appointment</span></Link>
        <button type="button" className="hidden max-[1025px]:grid max-[1025px]:place-items-center max-[1025px]:w-10.5 max-[1025px]:h-10.5
          max-[1025px]:border max-[1025px]:border-(--rule) max-[1025px]:rounded-xl max-[1025px]:bg-(--surface)
          max-[1025px]:text-(--blue) max-[401px]:w-8.5" aria-label={open ? "Close menu" : "Open menu"} aria-controls="primary-nav" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={20} /> : <Menu size={20} />}</button>
      </div>
    </div>
  </header>;
}
