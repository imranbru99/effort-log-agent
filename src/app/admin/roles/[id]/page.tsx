import { notFound } from "next/navigation";
import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { isAdmin } from "@/lib/permissions";
import { saveRole } from "@/server/admin-actions";
import { requireDesk } from "@/server/session";

type Props = { params: Promise<{ id: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

export const metadata = { title: "Role" };

export default async function RoleDetailPage({ params, searchParams }: Props) {
  const actor = await requireDesk();
  const { id } = await params;
  const query = await searchParams;
  const role = await prisma.role.findUnique({
    where: { id },
    include: { permissions: true },
  });
  if (!role) notFound();
  const permissions = await prisma.permission.findMany({ orderBy: { key: "asc" } });
  const selected = new Set(role.permissions.map((row) => row.permissionId));
  const admin = isAdmin(actor);
  return (
    <>
      <h1>{role.name}</h1>
      <Flash saved={one(query.saved)} error={one(query.error)} savedMessage="Role updated." />
      {admin ? (
        <form action={saveRole} className="fields">
          <input type="hidden" name="id" value={role.id} />
          <label>
            Description
            <textarea name="description" defaultValue={role.description} required minLength={8} />
          </label>
          <fieldset>
            <legend>Permissions</legend>
            {permissions.map((permission) => (
              <label key={permission.id} className="check">
                <input type="checkbox" name="permissionId" value={permission.id} defaultChecked={selected.has(permission.id)} />
                <span>
                  <strong>{permission.name}</strong>
                  <span className="muted"> — {permission.key}. {permission.description}</span>
                </span>
              </label>
            ))}
          </fieldset>
          <button className="btn btn-lime" type="submit">
            Save role
          </button>
        </form>
      ) : (
        <>
          <p>{role.description}</p>
          <p className="note-warn">Staff cannot edit roles. The permission list below is read-only.</p>
          <ul>
            {permissions
              .filter((permission) => selected.has(permission.id))
              .map((permission) => (
                <li key={permission.id}>
                  {permission.name} <span className="muted">({permission.key})</span>
                </li>
              ))}
          </ul>
        </>
      )}
    </>
  );
}
