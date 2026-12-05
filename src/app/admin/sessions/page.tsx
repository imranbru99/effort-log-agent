import Link from "next/link";
import { Flash } from "@/components/bits";
import { SessionFilters } from "@/components/session-filters";
import { SessionTable } from "@/components/session-table";
import { one } from "@/lib/format";
import { filterSessions, loadSessions } from "@/lib/sessions";

export const metadata = { title: "All sessions" };

export default async function AdminSessionsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = await searchParams;
  const q = one(query.q);
  const band = one(query.band);
  const rows = filterSessions(await loadSessions(), band, q);
  return (
    <>
      <div className="row-actions" style={{ justifyContent: "space-between" }}>
        <h1>All sessions</h1>
        <Link className="btn btn-lime" href="/admin/sessions/new">
          Log for someone
        </Link>
      </div>
      <Flash saved={one(query.saved)} savedMessage="The log was updated." />
      <SessionFilters action="/admin/sessions" q={q} band={band} />
      <SessionTable rows={rows} base="/admin/sessions" />
    </>
  );
}
