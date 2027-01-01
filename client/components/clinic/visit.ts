export const times = ["9:00 am", "10:30 am", "12:00 pm", "2:00 pm", "3:30 pm"];
export type Visit = { service: string; doctor: string; day: string; time: string; status?: "pending" | "confirmed" };

export function upcomingDays(from = new Date()) {
  const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "America/New_York" }).format(from);
  const date = new Date(today + "T12:00:00Z");
  const days: string[] = [];
  while (days.length < 10) {
    date.setUTCDate(date.getUTCDate() + 1);
    if (date.getUTCDay() !== 0 && date.getUTCDay() !== 6) {
      days.push(date.toLocaleDateString("en-US", { timeZone: "UTC", weekday: "short", month: "short", day: "numeric", year: "numeric" }));
    }
  }
  return days;
}

export function readVisit(raw: string | null): Visit | null {
  if (!raw) return null;
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!data || typeof data !== "object") return null;
  const { service, doctor, day, time } = data as Partial<Visit>;
  const status = (data as { status?: unknown }).status;
  if (typeof service !== "string" || !service.trim() ||
      typeof doctor !== "string" || !doctor.trim() ||
      typeof day !== "string" || !day.trim() ||
      typeof time !== "string" || !times.includes(time)) return null;
  return status === "confirmed" ? { service, doctor, day, time, status } : { service, doctor, day, time };
}
