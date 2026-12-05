import { redirect } from "next/navigation";
import { PageIntro } from "@/components/bits";
import { SessionTable } from "@/components/session-table";
import { canReadSessions, scopedWhere } from "@/lib/access";
import { MODERATE_NOTE } from "@/lib/copy";
import { loadSessions } from "@/lib/sessions";
import { requireUser } from "@/server/session";

export const metadata = { title: "Moderate marks" };

export default async function ModeratePage() {
  const user = await requireUser();
  if (!canReadSessions(user)) redirect("/forbidden");
  const rows = await loadSessions(scopedWhere(user, { effort: { lte: 5 } }));
  return (
    <>
      <PageIntro
        kicker="Moderate"
        title="Scores of 5 and under"
        lede={`These sessions file “${MODERATE_NOTE}” An easy outing lives in this band because you marked it there.`}
      />
      <SessionTable rows={rows} base="/sessions" />
    </>
  );
}
