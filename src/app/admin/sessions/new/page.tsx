import { redirect } from "next/navigation";
import { PageIntro } from "@/components/bits";
import { SessionEditor } from "@/components/session-editor";
import { activePeople, canWriteSessions } from "@/lib/access";
import { requireDesk } from "@/server/session";

export const metadata = { title: "Log a session" };

export default async function AdminNewSessionPage() {
  const user = await requireDesk();
  if (!canWriteSessions(user)) redirect("/forbidden");
  const people = await activePeople();
  return (
    <>
      <PageIntro kicker="Studio" title="Log a session for an account" lede="The score is still a number someone chooses. The desk does not invent a workout around it." />
      <SessionEditor surface="admin" people={people} ownerId={user.id} canAssign />
    </>
  );
}
