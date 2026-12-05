import { redirect } from "next/navigation";
import { PageIntro } from "@/components/bits";
import { SessionEditor } from "@/components/session-editor";
import { activePeople, canWriteAll, canWriteSessions } from "@/lib/access";
import { requireUser } from "@/server/session";

export const metadata = { title: "Log a session" };

export default async function NewSessionPage() {
  const user = await requireUser();
  if (!canWriteSessions(user)) redirect("/forbidden");
  const people = canWriteAll(user) ? await activePeople() : [];
  return (
    <>
      <PageIntro kicker="New session" title="Log what you did" lede="Name the activity and choose a score from 1 to 10. The note is filed from that score." />
      <SessionEditor surface="desk" people={people} ownerId={user.id} canAssign={canWriteAll(user)} />
    </>
  );
}
