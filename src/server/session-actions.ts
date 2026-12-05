"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { canEditSession, canWriteAll, canWriteSessions, resolveOwnerId } from "@/lib/access";
import { writeAudit } from "@/lib/audit";
import { isoDate } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { enqueueEffortNote, processDueJobs } from "@/lib/jobs";
import type { FormState } from "@/lib/types";
import { parseSession } from "@/lib/validators";
import { requireUser } from "@/server/session";

function refresh() {
  revalidatePath("/dashboard");
  revalidatePath("/sessions");
  revalidatePath("/hard");
  revalidatePath("/moderate");
  revalidatePath("/middle");
  revalidatePath("/week");
  revalidatePath("/calendar");
  revalidatePath("/board");
  revalidatePath("/admin");
  revalidatePath("/admin/sessions");
  revalidatePath("/admin/notes");
  revalidatePath("/admin/charts");
}

async function fileNote(sessionId: string, actorId: string) {
  await enqueueEffortNote(sessionId, actorId);
  await processDueJobs();
}

export async function saveSession(_prev: FormState, formData: FormData): Promise<FormState> {
  const actor = await requireUser();
  if (!canWriteSessions(actor)) return { error: "Your role cannot write sessions." };

  const parsed = parseSession(formData);
  if (!parsed.ok) return { error: parsed.error };

  const id = String(formData.get("id") || "");
  const surface = formData.get("surface") === "admin" ? "admin" : "desk";
  const ownerId = await resolveOwnerId(actor, String(formData.get("ownerId") || ""));
  if (!ownerId) return { error: "Choose a person who has an active account." };

  const data = {
    loggedOn: parsed.data.loggedOn,
    activity: parsed.data.activity,
    effort: parsed.data.effort,
    context: parsed.data.context,
  };

  if (id) {
    const existing = await prisma.session.findUnique({ where: { id } });
    if (!existing) return { error: "That session is no longer in the log." };
    if (!canEditSession(actor, existing.userId)) return { error: "You can edit only your own sessions." };
    const userId = canWriteAll(actor) ? ownerId : existing.userId;
    await prisma.session.update({ where: { id }, data: { ...data, userId } });
    await writeAudit(actor.id, "session.update", "Session", id, `Updated ${data.activity} on ${isoDate(data.loggedOn)} at ${data.effort}/10.`);
    await fileNote(id, actor.id);
    refresh();
    redirect(surface === "admin" ? `/admin/sessions/${id}?saved=1` : `/sessions/${id}?saved=1`);
  }

  const created = await prisma.session.create({ data: { ...data, userId: ownerId } });
  await writeAudit(
    actor.id,
    "session.create",
    "Session",
    created.id,
    `Logged ${data.activity} on ${isoDate(data.loggedOn)} at ${data.effort}/10.`,
  );
  await fileNote(created.id, actor.id);
  refresh();
  redirect(surface === "admin" ? `/admin/sessions/${created.id}?saved=1` : `/sessions/${created.id}?saved=1`);
}

export async function deleteSession(formData: FormData) {
  const actor = await requireUser();
  const id = String(formData.get("id") || "");
  const surface = formData.get("surface") === "admin" ? "admin" : "desk";
  const back = surface === "admin" ? `/admin/sessions/${id}` : `/sessions/${id}`;
  if (formData.get("confirm") !== "on") redirect(`${back}?error=confirm`);
  const existing = await prisma.session.findUnique({ where: { id } });
  if (!existing) redirect(surface === "admin" ? "/admin/sessions" : "/sessions");
  if (!canEditSession(actor, existing.userId)) redirect("/forbidden");
  await prisma.session.delete({ where: { id } });
  await writeAudit(actor.id, "session.delete", "Session", id, `Removed ${existing.activity} on ${isoDate(existing.loggedOn)}.`);
  refresh();
  redirect(surface === "admin" ? "/admin/sessions?saved=1" : "/sessions?saved=1");
}
