import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import about from "../../public/images/nurse/emma-about.webp";
import contact from "../../public/images/nurse/emma-contact.webp";
import services from "../../public/images/nurse/emma-services.webp";
import { interiorLink } from "../ui/classes";

const portraits = { about, contact, services };

export function EmmaCard({ portrait, label, title, children }: {
  portrait: keyof typeof portraits;
  label: string;
  title: string;
  children: string;
}) {
  return <aside aria-label={label} className="@container grid overflow-hidden rounded-[26px] border border-(--rule) bg-(--surface-tint)">
    <div className="grid items-end @min-[640px]:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
      <div className="self-center px-6 pt-6 @min-[640px]:p-8 @min-[960px]:p-12">
        <h2 className="font-heading text-[clamp(24px,4.5cqw,52px)] leading-[1.08] font-semibold tracking-tight text-balance">{title}</h2>
        <p className="mt-3 max-w-[43ch] leading-relaxed text-(--muted)">{children}</p>
        <Link className={interiorLink} href="/#emma">Talk to Emma <ArrowRight size={16} aria-hidden /></Link>
      </div>
      <div className="relative w-30 max-w-full justify-self-center sm:w-40 lg:w-52">
        <div aria-hidden className="absolute inset-x-0 bottom-0 aspect-square rounded-t-full border border-b-0 border-(--rule) bg-(--warm-tint)" />
        <Image src={portraits[portrait]} alt="Emma, Nivora Dental Clinic’s virtual nurse"
          sizes="(min-width: 1024px) 208px, (min-width: 640px) 160px, 120px"
          className="relative mt-2 block h-auto w-full filter-none @min-[640px]:mt-5" />
      </div>
    </div>
  </aside>;
}
