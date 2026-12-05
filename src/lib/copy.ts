export const EASE_NOTE = "Ease off and stop if you feel unwell.";
export const MODERATE_NOTE = "The session was moderate.";
export const MIDDLE_NOTE = "You marked a middle score. Effort Mark keeps the number and does not set a next session.";

export const DISCLAIMER =
  "Effort Mark stores the activity name and the effort score from 1 to 10 that you choose. A score of 9 or 10 files the note “Ease off and stop if you feel unwell.” A score of 5 or under files the note “The session was moderate.” Scores of 6, 7, and 8 stay a middle mark. None of these sentences is a training plan, a heart-rate zone, or medical advice. Stop and get help if you feel unwell. This log is not a medical device.";

export type EffortBand = "hard" | "moderate" | "middle";

export function bandFor(effort: number): EffortBand {
  if (effort >= 9) return "hard";
  if (effort <= 5) return "moderate";
  return "middle";
}

export function noteFor(effort: number) {
  const band = bandFor(effort);
  if (band === "hard") return EASE_NOTE;
  if (band === "moderate") return MODERATE_NOTE;
  return MIDDLE_NOTE;
}

export function bandLabel(effort: number) {
  const band = bandFor(effort);
  if (band === "hard") return "High mark";
  if (band === "moderate") return "Moderate mark";
  return "Middle mark";
}

export const ACTIVITY_HINTS = [
  "Canal walk",
  "Quarry steps",
  "Studio strength",
  "Yard clearing",
  "Pool lengths",
  "Commute ride",
  "Dance hour",
  "Climbing wall",
] as const;
