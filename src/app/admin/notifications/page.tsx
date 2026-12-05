import { prisma } from "@/lib/db";
import { formatDayTime } from "@/lib/format";
import { deleteNotification } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "All notices" };

export default async function AdminNotificationsPage() {
  await requirePermission("notifications.read");
  const rows = await prisma.notification.findMany({
    orderBy: { createdAt: "desc" },
    take: 80,
    include: { user: { select: { name: true, email: true } } },
  });
  return (
    <>
      <h1>Notices</h1>
      <p className="muted">In-app notes created when a filed sentence changes and the person asked to be told.</p>
      {rows.map((row) => (
        <article key={row.id} className="panel" style={{ marginBottom: "0.7rem" }}>
          <p className="kicker">{row.read ? "Read" : "Unread"}</p>
          <h2>{row.title}</h2>
          <p>{row.body}</p>
          <p className="muted">
            {row.user.name} · {row.user.email} · {formatDayTime(row.createdAt)}
          </p>
          <form action={deleteNotification}>
            <input type="hidden" name="id" value={row.id} />
            <button className="btn btn-ghost" type="submit">
              Remove notice
            </button>
          </form>
        </article>
      ))}
    </>
  );
}
