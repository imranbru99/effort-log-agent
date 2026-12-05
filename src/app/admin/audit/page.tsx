import { prisma } from "@/lib/db";
import { formatDayTime } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Audit" };

export default async function AuditPage() {
  await requirePermission("audit.read");
  const rows = await prisma.auditLog.findMany({
    orderBy: { createdAt: "desc" },
    take: 80,
    include: { actor: { select: { name: true, email: true } } },
  });
  return (
    <>
      <h1>Audit</h1>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>When</th>
              <th>Actor</th>
              <th>Action</th>
              <th>Detail</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>{formatDayTime(row.createdAt)}</td>
                <td>{row.actor?.email || "system"}</td>
                <td>
                  {row.action}
                  <div className="muted">
                    {row.entity} {row.entityId || ""}
                  </div>
                </td>
                <td>{row.detail}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
