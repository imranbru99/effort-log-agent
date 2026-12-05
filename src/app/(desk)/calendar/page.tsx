import Link from "next/link";
import { redirect } from "next/navigation";
import { canReadSessions, scopedWhere } from "@/lib/access";
import { isoDate, monthBounds } from "@/lib/dates";
import { formatMonth, one } from "@/lib/format";
import { loadSessions } from "@/lib/sessions";
import { requireUser } from "@/server/session";

export const metadata = { title: "Calendar" };

export default async function CalendarPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  if (!canReadSessions(user)) redirect("/forbidden");
  const query = await searchParams;
  const raw = one(query.month);
  const now = new Date();
  const match = /^(\d{4})-(\d{2})$/.exec(raw);
  const year = match ? Number(match[1]) : now.getFullYear();
  const monthIndex = match ? Number(match[2]) - 1 : now.getMonth();
  const { start, end } = monthBounds(year, monthIndex);
  const rows = await loadSessions(scopedWhere(user, { loggedOn: { gte: start, lte: end } }));
  const firstWeekday = start.getUTCDay();
  const daysInMonth = end.getUTCDate();
  const cells: Array<number | null> = [...Array.from({ length: firstWeekday }, () => null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];
  const prev = new Date(Date.UTC(year, monthIndex - 1, 1));
  const next = new Date(Date.UTC(year, monthIndex + 1, 1));
  const stamp = (date: Date) => `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}`;

  return (
    <>
      <div className="row-actions" style={{ justifyContent: "space-between" }}>
        <h1>{formatMonth(start)}</h1>
        <div className="row-actions">
          <Link className="btn btn-ghost" href={`/calendar?month=${stamp(prev)}`}>
            Previous
          </Link>
          <Link className="btn btn-ghost" href={`/calendar?month=${stamp(next)}`}>
            Next
          </Link>
        </div>
      </div>
      <div className="cal" aria-label="Month of sessions">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((label) => (
          <div key={label} className="muted">
            {label}
          </div>
        ))}
        {cells.map((day, index) => {
          if (!day) return <div key={`empty-${index}`} />;
          const key = isoDate(new Date(Date.UTC(year, monthIndex, day, 12)));
          const matches = rows.filter((row) => isoDate(row.loggedOn) === key);
          return (
            <div key={key} className="cal-day">
              <strong>{day}</strong>
              {matches.map((row) => (
                <div key={row.id}>
                  <Link href={`/sessions/${row.id}`}>
                    {row.effort} · {row.activity}
                  </Link>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </>
  );
}
