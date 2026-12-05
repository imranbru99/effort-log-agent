import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { saveSettings } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Settings" };

export default async function SettingsAdminPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("settings.write");
  const query = await searchParams;
  const rows = await prisma.setting.findMany();
  const map = Object.fromEntries(rows.map((row) => [row.key, row.value]));
  return (
    <>
      <h1>Settings</h1>
      <Flash saved={one(query.saved)} error={one(query.error)} savedMessage="Settings saved." />
      <form action={saveSettings} className="fields">
        <label>
          Company name
          <input name="companyName" defaultValue={map.companyName || "Effort Mark"} />
        </label>
        <label>
          Support email
          <input name="supportEmail" type="email" defaultValue={map.supportEmail || "hello@effortmark.test"} />
        </label>
        <label>
          Log name
          <input name="logName" defaultValue={map.logName || "Personal effort log"} />
        </label>
        <label className="check">
          <input type="checkbox" name="noteEnabled" defaultChecked={(map.noteEnabled ?? "true") === "true"} />
          noteEnabled — EFFORT_NOTE may file or replace the sentence
        </label>
        <p className="muted">When noteEnabled is off, the job records a skip and leaves the stored note unchanged.</p>
        <button className="btn btn-lime" type="submit">
          Save settings
        </button>
      </form>
    </>
  );
}
