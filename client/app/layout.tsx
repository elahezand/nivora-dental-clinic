import { FooterPage } from "../components/layout/footer-page";
import { CheckupPanel } from "../components/home/checkup-panel";
import { footerColumn } from "../components/ui/classes";
import type { Metadata } from "next";
import Link from "next/link";
import localFont from "next/font/local";
import { ArrowUp, Clock, Mail, MapPin, Phone } from "lucide-react";
import { ChristmasSnow } from "../components/layout/christmas-snow";
import { Header } from "../components/layout/header";
import progressStyles from "../components/layout/scroll-progress.module.css";
import { Brand, Tooth } from "../components/ui/brand";
import "./globals.css";
import QueryProvider from "../providers/queryProvider";
import { SiteChrome } from "../components/layout/site-chrome";

const fraunces = localFont({
  src: "../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--display-font",
  display: "swap",
});

const jakarta = localFont({
  src: "../node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--clinic-font",
  display: "swap",
});

const footerQuote = localFont({
  src: "../node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-italic.woff2",
  weight: "200 800",
  style: "italic",
  preload: false,
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Nivora Dental Clinic | Dental Care & Aesthetic Dentistry", template: "%s | Nivora Dental Clinic" },
  description: "Meet Emma, your virtual guide to Nivora Dental Clinic and our dental services.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-season="christmas" className={`${jakarta.variable} ${fraunces.variable} has-[dialog[open]]:overflow-hidden scroll-pt-(--nav-height) [--nav-height:calc(clamp(76px,5.7vw,94px)_+_1px)] [--scene-height:calc(100dvh_-_var(--nav-height))]`} suppressHydrationWarning>
    <head>
      <script dangerouslySetInnerHTML={{ __html: `
        try {
          const theme = localStorage.getItem("dentart-theme");
          if (theme === "light" || theme === "dark") document.documentElement.dataset.theme = theme;
        } catch {}
      ` }} />
    </head>
    <body id="top" className="m-0 bg-(--page) text-(--ink) font-sans min-h-dvh flex flex-col">
    <QueryProvider>
    <a className="fixed top-2 left-2 z-50 rounded-full [transform:translateY(-150%)] py-2.5 px-4.5 bg-(--surface) text-(--ink) shadow-(--shadow-soft) focus:[transform:none]" href="#main">Skip to content</a>
    <SiteChrome>
    <Header />
    <ChristmasSnow />
    <div aria-hidden="true" className={progressStyles.progress}>
      <span className={progressStyles.progressTooth}><Tooth size={15} /></span>
    </div>
    </SiteChrome>
    <main className="flex-[1] min-w-0" id="main" tabIndex={-1}>{children}</main>
    <SiteChrome>
    <FooterPage panel={<CheckupPanel />}>
    <footer className="site-footer border-t border-(--rule) text-sm
      [.footer-page_&]:grid [.footer-page_&]:grid-rows-[1fr_auto] [.footer-page_&]:border-t-0 [&_.site-footer-inner]:self-center
      bg-(--footer-base) text-(--ink)
      relative isolate [&_.brand]:whitespace-normal
      [&_.brand]:text-[length:clamp(24px,2.45vw,34px)] [&_.brand-icon]:w-[clamp(38px,4vw,52px)]
      [&_.brand-icon]:shrink-0 [&_.brand-tagline]:text-(--muted) [&_.brand-tagline]:leading-[1.4]
      [&_nav_a:hover]:text-(--blue) [&_nav_a:hover]:underline
      before:content-[''] before:absolute before:inset-0
      before:-z-1
      before:[background:url('/images/clinic/footer-smile.svg')_left_bottom_/_min(54vw,790px)_auto_no-repeat]">
      <div className="site-footer-inner w-[min(92%,var(--site-content-width))] mx-auto py-[clamp(28px,4vw,56px)] flex flex-wrap
        items-start justify-between gap-[32px_48px] max-[1025px]:grid max-[1025px]:grid-cols-[1fr_1fr]
        max-[651px]:grid-cols-[minmax(0,1fr)] max-[541px]:gap-7.5">
        <div className="footer-brand grid gap-3 text-(--muted) [&_.brand]:text-(--ink) [&_.brand]:mb-1.5 [&_a:not(.brand)]:flex
          [&_a:not(.brand)]:items-center [&_a:not(.brand)]:gap-[9px] [&_a:not(.brand):hover]:text-(--blue)
          [&_svg]:text-(--blue)">
          <Brand showTagline />
          <p className={`${footerQuote.className} text-lg leading-snug italic text-(--muted) max-w-[27ch] mb-1`}>Every visit starts with a conversation.</p>
          <Link href="/contact" className="motion-safe:transition-colors"><MapPin size={17} aria-hidden="true" />24 Nivora Crescent, Suite 300</Link>
        </div>
        <nav className="rounded-[24px] border border-(--rule) bg-(--surface) p-6 shadow-(--shadow-soft) grid grid-cols-2 gap-[18px_clamp(24px,6vw,92px)] max-[1025px]:col-span-full max-[1025px]:[grid-row:2]
          max-[651px]:[grid-row:auto] max-[541px]:w-full" aria-label="Footer navigation">
          <div className={footerColumn}>
            <p>Explore the clinic</p>
            <Link href="/services">Dental services</Link>
            <Link href="/doctors">Our doctors</Link>
            <Link href="/about">About Nivora</Link>
            <Link href="/gallery">Gallery</Link>
          </div>
          <div className={footerColumn}>
            <p>Patient information</p>
            <Link href="/first-visit">First visit guide</Link>
            <Link href="/contact">Contact &amp; location</Link>
            <Link href="/portal">Patient portal</Link>
          </div>
        </nav>
        <div className="footer-reception [&_h2]:text-(--blue) [&_h2]:mb-1 [&_h2]:text-[15px] [&_h2]:font-semibold grid gap-2.5 text-(--muted)
          [&_p]:flex [&_p]:items-center [&_p]:gap-[9px] [&_svg]:text-(--blue) [&_a]:text-(--blue)
          [&_a]:font-semibold [&_a]:mt-1.5 [&_a:hover]:underline">
          <h2 id="footer-reception">Reception</h2>
          <p><Clock size={17} aria-hidden="true" />Mon – Fri · 9 am – 5 pm</p>
          <p><Phone size={17} aria-hidden="true" /><a href="tel:+12125550146" className="hover:underline">+1 (212) 555-0146</a></p>
          <p><Mail size={17} aria-hidden="true" /><a href="mailto:hello@nivora.example" className="hover:underline">hello@nivora.example</a></p>
          <Link href="/contact">Address &amp; reception <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
      <div className="footer-bottom motion-safe:[&_a_svg]:transition-transform motion-safe:[&_a_svg]:duration-250
        motion-safe:[&_a:hover_svg]:-translate-y-[3px] [&_a]:py-2 [&_a]:px-4 [&_a]:border [&_a]:border-(--rule)
        [&_a]:bg-(--surface) [&_a]:shadow-(--shadow-soft) [&_a]:rounded-full
        [&_a]:inline-flex [&_a]:items-center [&_a]:gap-2 items-center w-[min(92%,var(--site-content-width))]
        mx-auto border-t border-(--rule) py-5 flex flex-wrap justify-between gap-3 text-(--muted)
        [&_a:hover]:text-(--blue) [&_a:hover]:border-(--blue)/40 motion-safe:[&_a]:transition-colors">
        <span>© Nivora Dental Clinic · Clinic details and profiles are illustrative</span>
        <a href="#top">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
      </div>
    </footer>
    </FooterPage>
    </SiteChrome>
    </QueryProvider>
  </body></html>;
}
