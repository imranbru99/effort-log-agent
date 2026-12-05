import Link from "next/link";
import { redirect } from "next/navigation";
import { Flash } from "@/components/bits";
import { SessionFilters } from "@/components/session-filters";
import { SessionTable } from "@/components/session-table";
import { canReadSessions, scopedWhere } from "@/lib/access";
import { one } from "@/lib/format";
import { filterSessions, loadSessions } from "@/lib/sessions";
import { requireUser } from "@/server/session";

export const metadata = { title: "Sessions" };

export default async function SessionsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  if (!canReadSessions(user)) redirect("/forbidden");
  const query = await searchParams;
  const q = one(query.q);
  const band = one(query.band);
  const rows = filterSessions(await loadSessions(scopedWhere(user)), band, q);
  return (
    <>
      <div className="row-actions" style={{ justifyContent: "space-between" }}>
        <h1>Sessions</h1>
        <Link className="btn btn-lime" href="/sessions/new">
          Log a session
        </Link>
      </div>
      <Flash saved={one(query.saved)} savedMessage="The log was updated." />
      <SessionFilters action="/sessions" q={q} band={band} />
      <SessionTable rows={rows} base="/sessions" />
    </>
  );
}
