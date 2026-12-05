import Link from "next/link";
import { bandLabel } from "@/lib/copy";
import { prisma } from "@/lib/db";
import { formatDay } from "@/lib/format";

export const metadata = { title: "Effort notes" };

export default async function NotesPage() {
  const rows = await prisma.session.findMany({
    where: { note: { not: "" } },
    include: { user: { select: { name: true, email: true } } },
    orderBy: { updatedAt: "desc" },
    take: 80,
  });
  return (
    <>
      <h1>Filed effort notes</h1>
      <p className="muted">These sentences were written by EFFORT_NOTE. An empty note means the job has not filed one, or noteEnabled skipped a rewrite.</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Day</th>
              <th>Activity</th>
              <th>Score</th>
              <th>Note</th>
              <th>Person</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>{formatDay(row.loggedOn)}</td>
                <td>
                  <Link href={`/admin/sessions/${row.id}`}>{row.activity}</Link>
                </td>
                <td>
                  {row.effort}/10 · {bandLabel(row.effort)}
                </td>
                <td>{row.note}</td>
                <td>{row.user.name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
