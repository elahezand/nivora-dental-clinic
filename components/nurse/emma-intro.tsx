import Image from "next/image";

export function EmmaIntro({ message, label = "Emma introduces this page" }: { message: string; label?: string }) {
  return <aside className="emma-intro" aria-label={label}>
    <figure className="emma-intro-portrait">
      <Image src="/images/nurse/emma.webp" width={882} height={1285} sizes="(min-width: 1024px) 220px, 96px"
        alt="Emma, Nivora Dental Clinic’s virtual nurse, holding her tablet" />
    </figure>
    <div className="emma-intro-bubble">
      <p className="emma-intro-name">Emma</p>
      <p>{message}</p>
    </div>
  </aside>;
}
