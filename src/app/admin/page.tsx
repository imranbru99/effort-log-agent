import Link from "next/link";
import { prisma } from "@/lib/db";
import { noteEnabled } from "@/lib/settings";
import { requireDesk } from "@/server/session";

export const metadata = { title: "Studio desk" };

export default async function AdminHomePage() {
  const actor = await requireDesk();
  const [people, sessions, pending, high, enabled] = await Promise.all([
    prisma.user.count(),
    prisma.session.count(),
    prisma.job.count({ where: { status: "pending" } }),
    prisma.session.count({ where: { effort: { gte: 9 } } }),
    noteEnabled(),
  ]);
  return (
    <>
      <h1>Studio desk</h1>
      <p className="muted">
        Signed in as {actor.name}. noteEnabled is {enabled ? "on" : "off"}. Staff cannot edit roles or delete accounts.
      </p>
      <section className="stat-row">
        <article className="card">
          <p className="kicker">Accounts</p>
          <b className="figure">{people}</b>
        </article>
        <article className="card">
          <p className="kicker">Sessions</p>
          <b className="figure">{sessions}</b>
        </article>
        <article className="card">
          <p className="kicker">High marks</p>
          <b className="figure">{high}</b>
        </article>
        <article className="card">
          <p className="kicker">Pending jobs</p>
          <b className="figure">{pending}</b>
        </article>
      </section>
      <div className="row-actions">
        <Link className="btn btn-lime" href="/admin/sessions">
          Sessions
        </Link>
        <Link className="btn btn-ghost" href="/admin/jobs">
          EFFORT_NOTE queue
        </Link>
        <Link className="btn btn-ghost" href="/admin/settings">
          noteEnabled
        </Link>
      </div>
    </>
  );
}
