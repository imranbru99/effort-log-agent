import { redirect } from "next/navigation";
import { EffortMeter } from "@/components/effort-meter";
import { PrintButton } from "@/components/print-button";
import { canReadSessions, scopedWhere } from "@/lib/access";
import { addDays, isoDate, last7Range } from "@/lib/dates";
import { formatDay } from "@/lib/format";
import { loadSessions } from "@/lib/sessions";
import { requireUser } from "@/server/session";
import Link from "next/link";

export const metadata = { title: "This week" };

export default async function WeekPage() {
  const user = await requireUser();
  if (!canReadSessions(user)) redirect("/forbidden");
  const { from, to } = last7Range();
  const rows = await loadSessions(scopedWhere(user, { loggedOn: { gte: from, lte: to } }));
  const days = Array.from({ length: 7 }, (_, index) => addDays(from, index));
  return (
    <>
      <div className="row-actions" style={{ justifyContent: "space-between" }}>
        <h1>This week</h1>
        <PrintButton label="Print the week" />
      </div>
      <p className="muted">
        {formatDay(from)} – {formatDay(to)}. Days with no session stay blank.
      </p>
      <div className="card-grid">
        {days.map((day) => {
          const key = isoDate(day);
          const matches = rows.filter((row) => isoDate(row.loggedOn) === key);
          return (
            <article key={key} className="card">
              <h2>{formatDay(day)}</h2>
              {matches.length ? (
                matches.map((row) => (
                  <p key={row.id}>
                    <Link href={`/sessions/${row.id}`}>{row.activity}</Link>
                    <EffortMeter effort={row.effort} />
                  </p>
                ))
              ) : (
                <p className="muted">No mark.</p>
              )}
            </article>
          );
        })}
      </div>
    </>
  );
}
