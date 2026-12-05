import { PageIntro } from "@/components/bits";
import { can } from "@/lib/permissions";
import { requireUser } from "@/server/session";

export const metadata = { title: "CSV" };

export default async function ExportPage() {
  const user = await requireUser();
  const all = can(user, "export.sessions") || can(user, "sessions.read.all");
  return (
    <>
      <PageIntro
        kicker="CSV"
        title="Take the rows with you"
        lede="The file includes the day, activity, score, band, filed note, your context line, and the person."
      />
      <div className="row-actions">
        <a className="btn btn-lime" href="/api/sessions/export">
          Download my sessions
        </a>
        {all ? (
          <a className="btn btn-ghost" href="/api/sessions/export?scope=all">
            Download every log
          </a>
        ) : (
          <p className="muted">A member download includes only your own sessions.</p>
        )}
      </div>
    </>
  );
}
