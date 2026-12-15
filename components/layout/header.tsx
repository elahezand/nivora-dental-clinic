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

  return <header className="site-header">
    <div className="header-inner">
      <Brand showTagline />
      <nav id="primary-nav" className={open ? "site-nav is-open" : "site-nav"} aria-label="Main navigation">
        {links.map(({ label, href }) => <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>)}
      </nav>
      <div className="header-actions">
        <ThemeToggle />
        <Link href="/book" className="header-book" aria-label="Book Appointment" aria-current={pathname === "/book" ? "page" : undefined} onClick={() => setOpen(false)}><CalendarDays size={21} /> <span>Book Appointment</span></Link>
        <button type="button" className="menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-controls="primary-nav" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={20} /> : <Menu size={20} />}</button>
      </div>
    </div>
  </header>;
}
