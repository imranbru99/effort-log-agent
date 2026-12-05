import { prisma } from "@/lib/db";

export const metadata = { title: "Permissions" };

export default async function PermissionsPage() {
  const permissions = await prisma.permission.findMany({
    orderBy: { key: "asc" },
    include: { roles: { include: { role: true } } },
  });
  return (
    <>
      <h1>Permissions</h1>
      <p className="muted">users.delete and roles.write belong to admin. Staff is seeded without them, and the server refuses those actions anyway.</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Key</th>
              <th>Name</th>
              <th>Roles</th>
            </tr>
          </thead>
          <tbody>
            {permissions.map((permission) => (
              <tr key={permission.id}>
                <td>{permission.key}</td>
                <td>
                  {permission.name}
                  <div className="muted">{permission.description}</div>
                </td>
                <td>{permission.roles.map((row) => row.role.name).join(", ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
