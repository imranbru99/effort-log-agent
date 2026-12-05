import Link from "next/link";
import { notFound } from "next/navigation";
import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatDayTime, one } from "@/lib/format";
import { requirePermission } from "@/server/session";

type Props = { params: Promise<{ id: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

export const metadata = { title: "Job" };

export default async function JobDetailPage({ params, searchParams }: Props) {
  await requirePermission("jobs.read");
  const { id } = await params;
  const query = await searchParams;
  const job = await prisma.job.findUnique({ where: { id }, include: { createdBy: true } });
  if (!job) notFound();
  return (
    <>
      <h1>{job.type}</h1>
      <Flash saved={one(query.saved)} savedMessage="Job queued." />
      <p>
        Status {job.status} · attempts {job.attempts} · {formatDayTime(job.createdAt)}
      </p>
      <p className="muted">Created by {job.createdBy?.email || "system"}.</p>
      <h2>Payload</h2>
      <pre className="panel">{job.payload}</pre>
      {job.result ? (
        <>
          <h2>Result</h2>
          <pre className="panel">{job.result}</pre>
        </>
      ) : null}
      {job.lastError ? <p className="note-bad">{job.lastError}</p> : null}
      <p>
        <Link href="/admin/jobs">Back to the queue</Link>
      </p>
    </>
  );
}
