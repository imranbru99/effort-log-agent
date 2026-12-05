import { writeAudit } from "@/lib/audit";
import { bandFor, noteFor } from "@/lib/copy";
import { isoDate } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { noteEnabled } from "@/lib/settings";

export function parseEffortPayload(payload: string) {
  let parsed: { sessionId?: string };
  try {
    parsed = JSON.parse(payload) as { sessionId?: string };
  } catch {
    throw new Error("Job payload is not valid JSON.");
  }
  if (!parsed.sessionId || typeof parsed.sessionId !== "string") {
    throw new Error("Job payload is missing sessionId.");
  }
  return { sessionId: parsed.sessionId };
}

export async function applyEffortNote(sessionId: string, actorId: string | null) {
  const session = await prisma.session.findUnique({
    where: { id: sessionId },
    include: { user: true },
  });
  if (!session) throw new Error("That session is no longer in the log.");

  const when = isoDate(session.loggedOn);
  if (!(await noteEnabled())) {
    const detail = `Skipped ${when} ${session.activity} for ${session.user.email} because noteEnabled is off. The stored note was left unchanged.`;
    await writeAudit(actorId, "note.skip", "Session", sessionId, detail);
    return detail;
  }

  if (!Number.isInteger(session.effort) || session.effort < 1 || session.effort > 10) {
    throw new Error("Effort must be a whole number from 1 to 10.");
  }

  const next = noteFor(session.effort);
  const previous = session.note;
  await prisma.session.update({
    where: { id: sessionId },
    data: { note: next },
  });

  const detail = `EFFORT_NOTE for ${session.user.email} on ${when}. Activity ${session.activity}. Effort ${session.effort}. Filed: ${next}`;
  await writeAudit(actorId, "note.write", "Session", sessionId, detail);

  if (next !== previous && session.user.notifyOnNote && session.user.active) {
    const title = bandFor(session.effort) === "hard" ? "High mark filed" : "Effort note filed";
    await prisma.notification.create({
      data: {
        userId: session.userId,
        title,
        body: `${when} · ${session.activity} · ${session.effort}/10. ${next} This follows the score you chose. It is not a training plan and it does not use heart-rate zones.`,
      },
    });
  }

  return detail;
}
