import Link from "next/link";
import { redirect } from "next/navigation";
import { PrintButton } from "@/components/print-button";
import { SessionTable } from "@/components/session-table";
import { canReadSessions, scopedWhere } from "@/lib/access";
import { bandFor } from "@/lib/copy";
import { last7Range } from "@/lib/dates";
import { formatDay } from "@/lib/format";
import { loadSessions, meanEffort } from "@/lib/sessions";
import { noteEnabled } from "@/lib/settings";
import { requireUser } from "@/server/session";

export const metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const user = await requireUser();
  if (!canReadSessions(user)) redirect("/forbidden");
  const { from, to } = last7Range();
  const [rows, enabled] = await Promise.all([
    loadSessions(scopedWhere(user, { userId: user.id, loggedOn: { gte: from, lte: to } })),
    noteEnabled(),
  ]);
  const hard = rows.filter((row) => bandFor(row.effort) === "hard").length;
  const moderate = rows.filter((row) => bandFor(row.effort) === "moderate").length;
  const filed = rows.filter((row) => row.note).length;

  return (
    <>
      <p className="kicker">
        Seven days · {formatDay(from)} – {formatDay(to)}
      </p>
      <div className="row-actions" style={{ justifyContent: "space-between" }}>
        <h1>Your marks this week</h1>
        <PrintButton label="Print this week" />
      </div>
      <p className="muted">
        Counts use the scores you chose.
        {enabled ? " noteEnabled is on, so EFFORT_NOTE can file sentences." : " noteEnabled is off, so the job will not replace notes."}{" "}
        {filed} of these sessions already have a stored note.
      </p>
      <section className="stat-row">
        <article className="card">
          <p className="kicker">Sessions</p>
          <b className="figure">{rows.length}</b>
          <p className="muted">Lines whose day falls in this window.</p>
        </article>
        <article className="card">
          <p className="kicker">Mean score</p>
          <b className="figure">{rows.length ? meanEffort(rows) : "—"}</b>
          <p className="muted">Average of the numbers you picked. Empty days are not stored as zero.</p>
        </article>
        <article className="card">
          <p className="kicker">High marks</p>
          <b className="figure">{hard}</b>
          <p className="muted">Scores of 9 or 10. The note asks you to ease off if you feel unwell.</p>
        </article>
        <article className="card">
          <p className="kicker">Moderate</p>
          <b className="figure">{moderate}</b>
          <p className="muted">Scores of 5 or under. The note says the session was moderate.</p>
        </article>
      </section>
      <div className="row-actions">
        <Link className="btn btn-lime" href="/sessions/new">
          Log a session
        </Link>
        <Link className="btn btn-ghost" href="/week">
          Open the week
        </Link>
      </div>
      <SessionTable rows={rows} base="/sessions" />
    </>
  );
}
