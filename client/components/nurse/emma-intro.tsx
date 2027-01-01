import Image from "next/image";
import aboutPortrait from "../../public/images/nurse/emma-about.webp";
import contactPortrait from "../../public/images/nurse/emma-contact.webp";
import servicesPortrait from "../../public/images/nurse/emma-services.webp";

const portraits = {
  about: aboutPortrait,
  contact: contactPortrait,
  services: servicesPortrait,
};

type EmmaIntroProps = {
  message: string;
  label: string;
  portrait: keyof typeof portraits;
};

export function EmmaIntro({ message, label, portrait }: EmmaIntroProps) {
  return <aside className="emma-intro" aria-label={label}>
    <figure className="emma-intro-portrait">
      <Image src={portraits[portrait]} sizes="(min-width: 1024px) 240px, 72px"
        alt="Emma, Nivora Dental Clinic’s virtual nurse" />
    </figure>
    <div className="emma-intro-bubble">
      <p className="emma-intro-name">Emma</p>
      <p>{message}</p>
    </div>
  </aside>;
}
