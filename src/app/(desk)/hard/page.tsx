import { redirect } from "next/navigation";
import { PageIntro } from "@/components/bits";
import { SessionTable } from "@/components/session-table";
import { canReadSessions, scopedWhere } from "@/lib/access";
import { EASE_NOTE } from "@/lib/copy";
import { loadSessions } from "@/lib/sessions";
import { requireUser } from "@/server/session";

export const metadata = { title: "High marks" };

export default async function HardPage() {
  const user = await requireUser();
  if (!canReadSessions(user)) redirect("/forbidden");
  const rows = await loadSessions(scopedWhere(user, { effort: { gte: 9 } }));
  return (
    <>
      <PageIntro
        kicker="High marks"
        title="Scores of 9 and 10"
        lede={`These sessions file “${EASE_NOTE}” The sentence is a reminder on the number you chose. It is not a plan to train harder or easier.`}
      />
      <SessionTable rows={rows} base="/sessions" />
    </>
  );
}
