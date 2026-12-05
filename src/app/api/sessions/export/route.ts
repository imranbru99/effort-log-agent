import { NextResponse } from "next/server";
import { sessionWhere } from "@/lib/access";
import { bandLabel } from "@/lib/copy";
import { toCsv } from "@/lib/csv";
import { isoDate } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { can } from "@/lib/permissions";
import { getSessionUser } from "@/server/session";

export async function GET(request: Request) {
  const user = await getSessionUser();
  if (!user) return new NextResponse("Sign in required", { status: 401 });
  const url = new URL(request.url);
  const scope = url.searchParams.get("scope") || "own";
  const where = scope === "all" ? {} : sessionWhere(user);
  if (scope === "all" && !can(user, "export.sessions") && !can(user, "sessions.read.all")) {
    return new NextResponse("Not allowed", { status: 403 });
  }
  const rows = await prisma.session.findMany({
    where,
    include: { user: { select: { name: true, email: true } } },
    orderBy: [{ loggedOn: "desc" }, { createdAt: "desc" }],
  });
  const csv = toCsv([
    ["day", "activity", "effort", "band", "note", "context", "person", "email"],
    ...rows.map((row) => [
      isoDate(row.loggedOn),
      row.activity,
      row.effort,
      bandLabel(row.effort),
      row.note,
      row.context,
      row.user.name,
      row.user.email,
    ]),
  ]);
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="effort-mark.csv"',
    },
  });
}
