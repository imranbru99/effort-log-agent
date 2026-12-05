import Link from "next/link";
import { redirect } from "next/navigation";
import { PageIntro } from "@/components/bits";
import { canReadSessions, scopedWhere } from "@/lib/access";
import { formatDay } from "@/lib/format";
import { loadSessions, meanEffort } from "@/lib/sessions";
import { requireUser } from "@/server/session";

export const metadata = { title: "By activity" };

export default async function BoardPage() {
  const user = await requireUser();
  if (!canReadSessions(user)) redirect("/forbidden");
  const rows = await loadSessions(scopedWhere(user));
  const groups = new Map<string, typeof rows>();
  for (const row of rows) {
    const key = row.activity.trim().toLowerCase();
    const list = groups.get(key) ?? [];
    list.push(row);
    groups.set(key, list);
  }
  const cards = [...groups.values()].sort((a, b) => b.length - a.length);
  return (
    <>
      <PageIntro
        kicker="By activity"
        title="The same name, gathered"
        lede="Grouping uses the activity text you typed. It does not suggest you repeat anything."
      />
      <div className="card-grid">
        {cards.map((group) => (
          <article key={group[0].activity} className="card">
            <h2>{group[0].activity}</h2>
            <p className="muted">
              {group.length} session{group.length === 1 ? "" : "s"} · mean {meanEffort(group)}
            </p>
            <ul>
              {group.slice(0, 6).map((row) => (
                <li key={row.id}>
                  <Link href={`/sessions/${row.id}`}>
                    {formatDay(row.loggedOn)} · {row.effort}/10
                  </Link>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </>
  );
}
