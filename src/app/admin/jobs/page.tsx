import Link from "next/link";
import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatDayTime, one } from "@/lib/format";
import { enqueueNote, processJobs } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Jobs" };

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const actor = await requirePermission("jobs.read");
  const query = await searchParams;
  const [jobs, sessions] = await Promise.all([
    prisma.job.findMany({ orderBy: { createdAt: "desc" }, take: 40, include: { createdBy: { select: { name: true } } } }),
    prisma.session.findMany({
      orderBy: { loggedOn: "desc" },
      take: 30,
      include: { user: { select: { name: true } } },
    }),
  ]);
  const processed = one(query.processed);
  const completed = one(query.completed);
  const failed = one(query.failed);
  const summary = processed ? `Processed ${processed}, completed ${completed}, failed ${failed}.` : "Queue updated.";
  return (
    <>
      <h1>EFFORT_NOTE queue</h1>
      <Flash saved={one(query.saved)} error={one(query.error)} savedMessage={summary} />
      <p className="muted">Signed in as {actor.name}. The only job type is EFFORT_NOTE. It files the sentence that matches the score when noteEnabled is on.</p>
      <form action={processJobs}>
        <button className="btn btn-lime" type="submit">
          Run due jobs
        </button>
      </form>
      <form action={enqueueNote} className="fields" style={{ marginTop: "1rem" }}>
        <label>
          Enqueue a session
          <select name="sessionId" required>
            {sessions.map((session) => (
              <option key={session.id} value={session.id}>
                {session.user.name} · {session.activity} · {session.effort}/10
              </option>
            ))}
          </select>
        </label>
        <button className="btn btn-quiet" type="submit">
          Queue EFFORT_NOTE
        </button>
      </form>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>When</th>
              <th>Type</th>
              <th>Status</th>
              <th>By</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job.id}>
                <td>
                  <Link href={`/admin/jobs/${job.id}`}>{formatDayTime(job.createdAt)}</Link>
                </td>
                <td>{job.type}</td>
                <td>
                  {job.status}
                  {job.lastError ? <div className="muted">{job.lastError}</div> : null}
                </td>
                <td>{job.createdBy?.name || "system"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
