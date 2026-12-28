export const times = ["9:00 am", "10:30 am", "12:00 pm", "2:00 pm", "3:30 pm"];
export type Visit = { service: string; doctor: string; day: string; time: string };

export function upcomingDays(from = new Date()) {
  const date = new Date(from);
  const days: string[] = [];
  while (days.length < 10) {
    date.setDate(date.getDate() + 1);
    if (date.getDay() !== 0 && date.getDay() !== 6) {
      days.push(date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" }));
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
  if (typeof service !== "string" || !service.trim() ||
      typeof doctor !== "string" || !doctor.trim() ||
      typeof day !== "string" || !day.trim() ||
      typeof time !== "string" || !times.includes(time)) return null;
  return { service, doctor, day, time };
}
