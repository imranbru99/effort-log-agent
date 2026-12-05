import { redirect } from "next/navigation";
import { PageIntro } from "@/components/bits";
import { SessionTable } from "@/components/session-table";
import { canReadSessions, scopedWhere } from "@/lib/access";
import { MIDDLE_NOTE } from "@/lib/copy";
import { loadSessions } from "@/lib/sessions";
import { requireUser } from "@/server/session";

export const metadata = { title: "Middle marks" };

export default async function MiddlePage() {
  const user = await requireUser();
  if (!canReadSessions(user)) redirect("/forbidden");
  const rows = await loadSessions(scopedWhere(user, { effort: { gte: 6, lte: 8 } }));
  return (
    <>
      <PageIntro kicker="Middle marks" title="Scores of 6, 7, and 8" lede={MIDDLE_NOTE} />
      <SessionTable rows={rows} base="/sessions" />
    </>
  );
}
