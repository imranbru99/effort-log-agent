import { notFound } from "next/navigation";
import { Flash, PageIntro } from "@/components/bits";
import { UserForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { can, isAdmin } from "@/lib/permissions";
import { deleteUser } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

type Props = { params: Promise<{ id: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

export const metadata = { title: "Account" };

export default async function UserDetailPage({ params, searchParams }: Props) {
  const actor = await requirePermission("users.read");
  const { id } = await params;
  const query = await searchParams;
  const user = await prisma.user.findUnique({ where: { id }, include: { role: true, _count: { select: { sessions: true } } } });
  if (!user) notFound();
  const roles = await prisma.role.findMany({ orderBy: { name: "asc" } });
  const staffBlocked = !isAdmin(actor) && user.role.name === "ADMIN";
  return (
    <>
      <PageIntro kicker={user.role.name} title={user.name} lede={`${user.email} · ${user._count.sessions} sessions`} />
      <Flash saved={one(query.saved)} error={one(query.error)} savedMessage="Account saved." />
      {can(actor, "users.write") && !staffBlocked ? (
        <UserForm
          roles={roles}
          lockAdminRole={!isAdmin(actor)}
          user={{
            id: user.id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            address: user.address,
            roleId: user.roleId,
            active: user.active,
            notifyOnNote: user.notifyOnNote,
          }}
        />
      ) : (
        <p className="muted">This admin account can be edited only by an admin.</p>
      )}
      {isAdmin(actor) && can(actor, "users.delete") ? (
        <form action={deleteUser} className="fields" style={{ marginTop: "1.2rem" }}>
          <input type="hidden" name="id" value={user.id} />
          <label className="check">
            <input type="checkbox" name="confirm" />
            Delete this account and its sessions
          </label>
          <button className="btn btn-ghost" type="submit">
            Delete account
          </button>
        </form>
      ) : (
        <p className="muted">Staff cannot delete accounts.</p>
      )}
    </>
  );
}
