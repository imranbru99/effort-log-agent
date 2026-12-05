import Link from "next/link";
import { EffortMeter } from "@/components/effort-meter";
import { bandLabel, noteFor } from "@/lib/copy";
import { isoDate } from "@/lib/dates";
import { formatDay, formatDayTime } from "@/lib/format";
import type { LoadedSession } from "@/lib/sessions";
import { deleteSession } from "@/server/session-actions";
import { enqueueNote } from "@/server/admin-actions";

export function SessionDetail({
  session,
  surface,
  canEdit,
  canEnqueue,
  enabled,
}: {
  session: LoadedSession;
  surface: "desk" | "admin";
  canEdit: boolean;
  canEnqueue: boolean;
  enabled: boolean;
}) {
  const base = surface === "admin" ? "/admin/sessions" : "/sessions";
  const expected = noteFor(session.effort);
  return (
    <article className="panel">
      <p className="kicker">{formatDay(session.loggedOn)}</p>
      <h2>{session.activity}</h2>
      <p className="muted">
        {session.user.name} · {session.user.email} · {isoDate(session.loggedOn)}
      </p>
      <EffortMeter effort={session.effort} />
      <p>
        <span className={`pill${session.effort >= 9 ? " hard" : ""}`}>{bandLabel(session.effort)}</span>
      </p>
      {session.effort >= 9 ? <p className="note-warn">{session.note || expected}</p> : <p className="note-ok">{session.note || "Note not filed yet."}</p>}
      <p className="muted">
        The rule for this score would file: {expected}. {enabled ? "noteEnabled is on." : "noteEnabled is off, so a new job will leave the stored note unchanged."}
      </p>
      {session.context ? <p>{session.context}</p> : <p className="muted">No extra note from the person.</p>}
      <p className="muted">Logged {formatDayTime(session.createdAt)}. Updated {formatDayTime(session.updatedAt)}.</p>
      <div className="row-actions">
        {canEdit ? (
          <Link className="btn btn-lime" href={`${base}/${session.id}/edit`}>
            Edit
          </Link>
        ) : null}
        <Link className="btn btn-ghost" href={base}>
          Back to the list
        </Link>
      </div>
      {canEnqueue ? (
        <form action={enqueueNote} className="row-actions">
          <input type="hidden" name="sessionId" value={session.id} />
          <button className="btn btn-quiet" type="submit">
            Queue EFFORT_NOTE again
          </button>
        </form>
      ) : null}
      {canEdit ? (
        <form action={deleteSession} className="fields" style={{ marginTop: "1rem" }}>
          <input type="hidden" name="id" value={session.id} />
          <input type="hidden" name="surface" value={surface} />
          <label className="check">
            <input type="checkbox" name="confirm" />
            Remove this session from the log
          </label>
          <button className="btn btn-ghost" type="submit">
            Delete session
          </button>
        </form>
      ) : null}
    </article>
  );
}
