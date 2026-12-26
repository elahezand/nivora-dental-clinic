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

  return <aside className={`emma-intro ${isContact ? "lg:relative lg:isolate lg:content-end" : "lg:grid-cols-[132px_minmax(0,1fr)]!"}`} aria-label={label}>
    <figure className={`emma-intro-portrait ${isContact
      ? "lg:absolute lg:bottom-0 lg:left-1/2 lg:h-[min(100%,340px)]! lg:w-[min(100%,250px)]! lg:-translate-x-1/2"
      : "lg:h-[175px]! lg:w-[132px]!"}`}>
      <Image src={portraits[portrait]} sizes={isContact ? "(min-width: 1024px) 250px, 72px" : "(min-width: 1024px) 132px, 72px"} alt="" />
    </figure>
    <div className={`emma-intro-bubble ${isContact ? "lg:relative lg:z-10" : ""}`}>
      <p className="emma-intro-name">Emma</p>
      <p>{message}</p>
    </div>
  </aside>;
}
