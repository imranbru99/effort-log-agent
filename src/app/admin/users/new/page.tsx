import { PageIntro } from "@/components/bits";
import { UserForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { isAdmin } from "@/lib/permissions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "New account" };

export default async function NewUserPage() {
  const actor = await requirePermission("users.write");
  const roles = await prisma.role.findMany({ orderBy: { name: "asc" } });
  return (
    <>
      <PageIntro kicker="Accounts" title="New account" lede="Staff can create member and staff accounts. Only an admin can assign the admin role." />
      <UserForm roles={roles} lockAdminRole={!isAdmin(actor)} />
    </>
  );
}
