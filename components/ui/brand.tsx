export function Tooth({ size = 28 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M16 5c-3.6 0-5.3-2.5-8.3-2.5C3.9 2.5 2 5.5 2 9c0 4 2.7 6.9 3.6 10 .8 2.9.9 10.1 3.8 10.1 2.4 0 2.2-9.4 6.6-9.4s4.2 9.4 6.6 9.4c2.9 0 3-7.2 3.8-10.1.9-3.1 3.6-6 3.6-10 0-3.5-1.9-6.5-5.7-6.5C21.3 2.5 19.6 5 16 5Z" />
    <path d="M10 3c2 1.8 5 4 9 4.4" />
  </svg>;
}

export function Brand({ showTagline = false }: { showTagline?: boolean }) {
  return <a className="brand" href="/" aria-label="Nivora Dental Clinic">
    <span className="brand-icon"><Tooth /></span>
    <span><strong>Nivora</strong> Dental<span className="brand-clinic"> Clinic</span>{showTagline && <small className="brand-tagline">Dental Care &amp; Aesthetic Dentistry</small>}</span>
  </a>;
}
