import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";
import { can } from "@/lib/permissions";
import type { SessionUser } from "@/lib/types";

export function seesAllSessions(user: SessionUser) {
  return can(user, "sessions.read.all");
}

export function canWriteAll(user: SessionUser) {
  return can(user, "sessions.write.all");
}

export function canWriteSessions(user: SessionUser) {
  return can(user, "sessions.write.own") || can(user, "sessions.write.all");
}

export function canReadSessions(user: SessionUser) {
  return can(user, "sessions.read.own") || can(user, "sessions.read.all");
}

export function sessionWhere(user: SessionUser): Prisma.SessionWhereInput {
  return seesAllSessions(user) ? {} : { userId: user.id };
}

export function scopedWhere(user: SessionUser, extra: Prisma.SessionWhereInput = {}): Prisma.SessionWhereInput {
  return { AND: [sessionWhere(user), extra] };
}

export function canEditSession(user: SessionUser, ownerId: string) {
  if (canWriteAll(user)) return true;
  return can(user, "sessions.write.own") && user.id === ownerId;
}

export function canViewSession(user: SessionUser, ownerId: string) {
  if (seesAllSessions(user)) return true;
  return can(user, "sessions.read.own") && user.id === ownerId;
}

export async function resolveOwnerId(actor: SessionUser, requested: string) {
  if (!canWriteAll(actor)) return actor.id;
  const id = requested || actor.id;
  const owner = await prisma.user.findFirst({ where: { id, active: true } });
  return owner?.id ?? null;
}

export async function activePeople() {
  return prisma.user.findMany({
    where: { active: true },
    orderBy: { name: "asc" },
    select: { id: true, name: true, email: true },
  });
}
