import Image from "next/image";
import contactPortrait from "../../public/images/nurse/emma-contact.webp";
import servicesPortrait from "../../public/images/nurse/emma-services.webp";

const portraits = {
  contact: contactPortrait,
  services: servicesPortrait,
};

type EmmaIntroProps = {
  message: string;
  label: string;
  portrait: keyof typeof portraits;
};

export function EmmaIntro({ message, label, portrait }: EmmaIntroProps) {
  const isContact = portrait === "contact";

  return <aside className={`emma-intro ${isContact ? "lg:relative lg:isolate lg:content-end" : ""}`} aria-label={label}>
    <figure className={`emma-intro-portrait ${isContact ? "lg:absolute lg:inset-y-0 lg:left-1/2 lg:h-full! lg:w-[min(100%,335px)]! lg:-translate-x-1/2" : ""}`}>
      <Image src={portraits[portrait]} sizes={isContact ? "(min-width: 1024px) 335px, 88px" : "(min-width: 1024px) 240px, 88px"} alt="" />
    </figure>
    <div className={`emma-intro-bubble ${isContact ? "lg:relative lg:z-10" : ""}`}>
      <p className="emma-intro-name">Emma</p>
      <p>{message}</p>
    </div>
  </aside>;
}
