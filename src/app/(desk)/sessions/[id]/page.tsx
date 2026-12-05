import { notFound, redirect } from "next/navigation";
import { Flash } from "@/components/bits";
import { PrintButton } from "@/components/print-button";
import { SessionDetail } from "@/components/session-detail";
import { canEditSession, canViewSession } from "@/lib/access";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { can } from "@/lib/permissions";
import { noteEnabled } from "@/lib/settings";
import { requireUser } from "@/server/session";

type Props = { params: Promise<{ id: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const session = await prisma.session.findUnique({ where: { id } });
  return { title: session?.activity ?? "Session" };
}

export default async function SessionPage({ params, searchParams }: Props) {
  const user = await requireUser();
  const { id } = await params;
  const query = await searchParams;
  const session = await prisma.session.findUnique({
    where: { id },
    include: { user: { select: { id: true, name: true, email: true } } },
  });
  if (!session) notFound();
  if (!canViewSession(user, session.userId)) redirect("/forbidden");
  const enabled = await noteEnabled();
  return (
    <>
      <div className="row-actions" style={{ justifyContent: "space-between" }}>
        <h1>{session.activity}</h1>
        <PrintButton />
      </div>
      <Flash saved={one(query.saved)} error={one(query.error)} savedMessage="Session saved and the note job has run." />
      <SessionDetail
        session={session}
        surface="desk"
        canEdit={canEditSession(user, session.userId)}
        canEnqueue={can(user, "jobs.process")}
        enabled={enabled}
      />
    </>
  );
}
