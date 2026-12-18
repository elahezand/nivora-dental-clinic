import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUp, Clock, Mail, MapPin, Phone } from "lucide-react";
import { Header } from "../components/layout/header";
import { Brand } from "../components/ui/brand";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Nivora Dental Clinic | Dental Care & Aesthetic Dentistry", template: "%s | Nivora Dental Clinic" },
  description: "Meet Emma, your virtual guide to Nivora Dental Clinic and our dental services.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body id="top">
    <a className="skip-link" href="#main">Skip to content</a>
    <Header />
    <main id="main" tabIndex={-1}>{children}</main>
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="footer-brand">
          <Brand showTagline />
          <p className="footer-note">Every visit starts with a conversation.</p>
          <Link href="/contact"><MapPin size={17} aria-hidden="true" />24 Nivora Crescent, Suite 300</Link>
        </div>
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
        <div className="footer-reception">
          <h2>Reception</h2>
          <p><Clock size={17} aria-hidden="true" />Mon – Fri · 9 am – 5 pm</p>
          <p><Phone size={17} aria-hidden="true" />+1 (212) 555-0146</p>
          <p><Mail size={17} aria-hidden="true" />hello@nivora.example</p>
          <Link href="/contact">Clinic details &amp; directions <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© Nivora Dental Clinic · Demo site with fictional clinic details</span>
        <a href="#top">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
      </div>
    </footer>
  </body></html>;
}
