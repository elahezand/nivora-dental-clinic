import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "../components/layout/header";
import { Brand } from "../components/ui/brand";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Nivora Dental Clinic | Dental Care & Aesthetic Dentistry", template: "%s | Nivora Dental Clinic" },
  description: "Meet Emma, your virtual guide to Nivora Dental Clinic and our dental services.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>
    <a className="skip-link" href="#main">Skip to content</a>
    <Header />
    <main id="main" tabIndex={-1}>{children}</main>
    <footer className="site-footer">
      <div className="site-footer-inner">
        <Brand showTagline />
        <nav className="footer-nav" aria-label="Footer navigation">
          <div className="footer-nav-group">
            <p>Explore the clinic</p>
            <Link href="/services">Dental services</Link>
            <Link href="/doctors">Our doctors</Link>
            <Link href="/about">About Nivora</Link>
            <Link href="/gallery">Gallery</Link>
          </div>
          <div className="footer-nav-group">
            <p>Patient information</p>
            <Link href="/book">Plan a visit</Link>
            <Link href="/contact">Contact &amp; location</Link>
            <Link href="/portal">Patient portal</Link>
          </div>
        </nav>
      </div>
    </footer>
  </body></html>;
}
