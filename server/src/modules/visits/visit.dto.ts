import { z } from "zod";

export function visitDays(now = new Date()) {
  const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "America/New_York" }).format(now);
  const date = new Date(today + "T12:00:00Z");
  const days: string[] = [];
  while (days.length < 10) {
    date.setUTCDate(date.getUTCDate() + 1);
    if (date.getUTCDay() % 6 !== 0) days.push(date.toLocaleDateString("en-US", {
      timeZone: "UTC", weekday: "short", month: "short", day: "numeric", year: "numeric",
    }));
  }
  return days;
}

export const requestSchema = z.strictObject({
  service: z.enum(["Checkups & general care", "Preventive care", "Children’s dentistry", "Orthodontics",
    "Dental implants", "Dentures", "Cosmetic consultation", "Veneers & composite bonding"]),
  doctor: z.enum(["Dr. Sara Ellis", "Dr. Daniel Reed", "Dr. Maya Lane"]),
  day: z.string().refine(day => visitDays().includes(day), "Choose an upcoming weekday"),
  time: z.enum(["9:00 am", "10:30 am", "12:00 pm", "2:00 pm", "3:30 pm"]),
});
export type VisitRequest = z.infer<typeof requestSchema>;
