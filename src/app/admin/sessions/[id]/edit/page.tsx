import { notFound, redirect } from "next/navigation";
import { PageIntro } from "@/components/bits";
import { SessionEditor } from "@/components/session-editor";
import { activePeople, canEditSession } from "@/lib/access";
import { prisma } from "@/lib/db";
import { requireDesk } from "@/server/session";

type Props = { params: Promise<{ id: string }> };

export const metadata = { title: "Edit session" };

export default async function AdminEditSessionPage({ params }: Props) {
  const user = await requireDesk();
  const { id } = await params;
  const session = await prisma.session.findUnique({ where: { id } });
  if (!session) notFound();
  if (!canEditSession(user, session.userId)) redirect("/forbidden");
  return (
    <>
      <PageIntro kicker="Edit" title="Update a studio session" lede="Changing the score queues EFFORT_NOTE so the sentence matches." />
      <SessionEditor surface="admin" people={await activePeople()} ownerId={session.userId} canAssign session={session} />
    </>
  );
}
