import { DenturesIcon } from "../ui/dentures-icon";
import { AlignHorizontalSpaceAround, Baby, ShieldCheck, Sparkles, ScanLine } from "lucide-react";
import { Tooth } from "../ui/brand";

export const services = [
  { id: "general", name: "General dentistry", icon: Tooth, description: "Checkups, routine care, and a place to start when you have a dental concern." },
  { id: "implants", name: "Dental implants", icon: ScanLine, description: "Discuss options for replacing missing teeth and what an implant consultation involves." },
  { id: "orthodontics", name: "Orthodontics", icon: AlignHorizontalSpaceAround, description: "Talk through concerns about the alignment of your teeth or bite." },
  { id: "cosmetic", name: "Cosmetic dentistry", icon: Sparkles, description: "Discuss the changes you’d like to make to your smile and the options you can explore." },
  { id: "preventive", name: "Preventive care", icon: ShieldCheck, description: "Plan regular visits and bring your questions about caring for your teeth at home." },
  { id: "kids", name: "Children’s dentistry", icon: Baby, description: "Plan your child’s first checkup and ask about brushing, baby teeth and making visits feel familiar." },
  { id: "dentures", name: "Dentures", icon: DenturesIcon, description: "Explore full and partial dentures or discuss the fit of your current dentures." },
];
