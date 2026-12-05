import type { Prisma } from "@prisma/client";
import { bandFor } from "@/lib/copy";
import { prisma } from "@/lib/db";

const include = {
  user: { select: { id: true, name: true, email: true } },
} satisfies Prisma.SessionInclude;

export type LoadedSession = Prisma.SessionGetPayload<{ include: typeof include }>;

export async function loadSessions(where: Prisma.SessionWhereInput = {}) {
  return prisma.session.findMany({
    where,
    include,
    orderBy: [{ loggedOn: "desc" }, { createdAt: "desc" }],
  });
}

export function filterSessions<T extends LoadedSession>(rows: T[], band: string, q: string) {
  const needle = q.trim().toLowerCase();
  return rows.filter((row) => {
    const mark = bandFor(row.effort);
    if (band === "hard" && mark !== "hard") return false;
    if (band === "moderate" && mark !== "moderate") return false;
    if (band === "middle" && mark !== "middle") return false;
    if (!needle) return true;
    const hay = `${row.activity} ${row.context} ${row.note} ${row.user.name} ${row.user.email}`.toLowerCase();
    return hay.includes(needle);
  });
}

export function meanEffort(rows: Array<{ effort: number }>) {
  if (!rows.length) return 0;
  const total = rows.reduce((sum, row) => sum + row.effort, 0);
  return Math.round((total / rows.length) * 10) / 10;
}
