import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatDayTime, one } from "@/lib/format";
import { markAllNotifications, markNotification } from "@/server/account-actions";
import { requireUser } from "@/server/session";

export const metadata = { title: "Notices" };

export default async function NotificationsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const query = await searchParams;
  const notices = await prisma.notification.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" } });
  return (
    <>
      <div className="row-actions" style={{ justifyContent: "space-between" }}>
        <h1>Notices</h1>
        <form action={markAllNotifications}>
          <button className="btn btn-ghost" type="submit">
            Mark all read
          </button>
        </form>
      </div>
      <Flash saved={one(query.saved)} savedMessage="Notices updated." />
      {notices.length ? (
        notices.map((notice) => (
          <article key={notice.id} className="panel" style={{ marginBottom: "0.7rem" }}>
            <p className="kicker">{notice.read ? "Read" : "New"}</p>
            <h2>{notice.title}</h2>
            <p>{notice.body}</p>
            <p className="muted">{formatDayTime(notice.createdAt)}</p>
            {notice.read ? null : (
              <form action={markNotification}>
                <input type="hidden" name="id" value={notice.id} />
                <button className="btn btn-quiet" type="submit">
                  Mark read
                </button>
              </form>
            )}
          </article>
        ))
      ) : (
        <p className="muted">No notices yet. A filed note can create one if you leave that preference on.</p>
      )}
    </>
  );
}
