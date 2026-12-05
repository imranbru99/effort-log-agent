import { notFound, redirect } from "next/navigation";
import { PageIntro } from "@/components/bits";
import { SessionEditor } from "@/components/session-editor";
import { activePeople, canEditSession, canWriteAll } from "@/lib/access";
import { prisma } from "@/lib/db";
import { requireUser } from "@/server/session";

type Props = { params: Promise<{ id: string }> };

export const metadata = { title: "Edit session" };

export default async function EditSessionPage({ params }: Props) {
  const user = await requireUser();
  const { id } = await params;
  const session = await prisma.session.findUnique({ where: { id } });
  if (!session) notFound();
  if (!canEditSession(user, session.userId)) redirect("/forbidden");
  const people = canWriteAll(user) ? await activePeople() : [];
  return (
    <>
      <PageIntro kicker="Edit" title="Change the activity or the score" lede="Saving runs EFFORT_NOTE again so the stored sentence matches the score." />
      <SessionEditor surface="desk" people={people} ownerId={user.id} canAssign={canWriteAll(user)} session={session} />
    </>
  );
}
