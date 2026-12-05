import Link from "next/link";
import { prisma } from "@/lib/db";
import { isAdmin } from "@/lib/permissions";
import { requireDesk } from "@/server/session";

export const metadata = { title: "Roles" };

export default async function RolesPage() {
  const actor = await requireDesk();
  const roles = await prisma.role.findMany({ include: { _count: { select: { users: true, permissions: true } } }, orderBy: { name: "asc" } });
  return (
    <>
      <h1>Roles</h1>
      <p className="muted">
        {isAdmin(actor)
          ? "Admins can change the permission set on each role."
          : "Staff can read roles. Staff cannot edit them."}
      </p>
      <div className="card-grid">
        {roles.map((role) => (
          <article key={role.id} className="card">
            <h2>
              <Link href={`/admin/roles/${role.id}`}>{role.name}</Link>
            </h2>
            <p>{role.description}</p>
            <p className="muted">
              {role._count.users} accounts · {role._count.permissions} permissions
            </p>
          </article>
        ))}
      </div>
    </>
  );
}
