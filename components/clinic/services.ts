import { DenturesIcon } from "../ui/dentures-icon";
import { AlignHorizontalSpaceAround, Baby, ShieldCheck, Sparkles, ScanLine } from "lucide-react";
import { Tooth } from "../ui/brand";
import { VeneerIcon } from "../ui/veneer-icon";

export const services = [
  { id: "general", name: "Checkups & general care", previousName: "General dentistry", icon: Tooth, description: "Book a checkup or start here if you have a dental concern and aren’t sure what kind of care to choose." },
  { id: "preventive", name: "Preventive care", icon: ShieldCheck, description: "Plan regular visits and bring your questions about caring for your teeth at home." },
  { id: "kids", name: "Children’s dentistry", icon: Baby, description: "Plan your child’s first checkup and ask about brushing, baby teeth and making visits feel familiar." },
  { id: "orthodontics", name: "Orthodontics", icon: AlignHorizontalSpaceAround, description: "Talk through concerns about the alignment of your teeth or bite." },
  { id: "implants", name: "Dental implants", icon: ScanLine, description: "Discuss options for replacing missing teeth and what an implant consultation involves." },
  { id: "dentures", name: "Dentures", icon: DenturesIcon, description: "Explore full and partial dentures or discuss the fit of your current dentures." },
  { id: "cosmetic", name: "Cosmetic consultation", previousName: "Cosmetic dentistry", icon: Sparkles, description: "Want to change something about your smile? Start here to discuss your goals and explore different options." },
  { id: "veneers", name: "Veneers & composite bonding", icon: VeneerIcon, description: "Compare porcelain veneers and composite bonding, and discuss the changes you’d like to make to your smile." },
];
