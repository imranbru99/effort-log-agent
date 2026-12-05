import { isoDate, parseDay, todayStamp } from "@/lib/dates";

export type SessionInput = {
  loggedOn: Date;
  activity: string;
  effort: number;
  context: string;
};

export function parseSession(formData: FormData): { ok: true; data: SessionInput } | { ok: false; error: string } {
  const loggedOn = parseDay(String(formData.get("loggedOn") || ""));
  const activity = String(formData.get("activity") || "").trim().replace(/\s+/g, " ").slice(0, 80);
  const effortRaw = String(formData.get("effort") || "").trim();
  const context = String(formData.get("context") || "").trim().slice(0, 400);

  if (!loggedOn) return { ok: false, error: "Enter the day of the session as a calendar date." };
  if (isoDate(loggedOn) > isoDate(todayStamp())) {
    return { ok: false, error: "The session day cannot be in the future." };
  }
  if (activity.length < 2) return { ok: false, error: "Name the activity in your own words." };
  if (!/^\d+$/.test(effortRaw)) return { ok: false, error: "Choose an effort score from 1 to 10." };
  const effort = Number(effortRaw);
  if (effort < 1 || effort > 10) return { ok: false, error: "Effort is a whole number from 1 to 10 that you choose." };

  return { ok: true, data: { loggedOn, activity, effort, context } };
}

export function cleanEmail(value: FormDataEntryValue | null) {
  return String(value || "").trim().toLowerCase();
}

export function validEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 160;
}

export function cleanText(value: FormDataEntryValue | null, max: number) {
  return String(value || "").trim().slice(0, max);
}

export function slugify(value: string) {
  const slug = value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
  return slug || "note";
}

export function safeNext(value: FormDataEntryValue | null) {
  if (typeof value !== "string") return "/dashboard";
  if (!value.startsWith("/") || value.startsWith("//") || value.includes("\\")) return "/dashboard";
  return value;
}
