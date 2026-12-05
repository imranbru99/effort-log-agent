"use client";

import { useActionState } from "react";
import { ACTIVITY_HINTS } from "@/lib/copy";
import { isoDate } from "@/lib/dates";
import type { PersonOption } from "@/lib/types";
import { saveSession } from "@/server/session-actions";

const initial = { error: "" };

function localToday() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

export function SessionEditor({
  surface,
  people,
  ownerId,
  canAssign,
  session,
}: {
  surface: "desk" | "admin";
  people: PersonOption[];
  ownerId: string;
  canAssign: boolean;
  session?: { id: string; loggedOn: Date | string; activity: string; effort: number; context: string; userId: string };
}) {
  const [state, action, pending] = useActionState(saveSession, initial);
  const logged = session ? (session.loggedOn instanceof Date ? session.loggedOn : new Date(session.loggedOn)) : null;
  const day = logged ? isoDate(logged) : localToday();
  return (
    <form className="fields" action={action}>
      {state.error ? (
        <p className="note-bad" role="alert">
          {state.error}
        </p>
      ) : null}
      <input type="hidden" name="surface" value={surface} />
      {session ? <input type="hidden" name="id" value={session.id} /> : null}
      {canAssign ? (
        <label>
          Person
          <select name="ownerId" defaultValue={session?.userId || ownerId} required>
            {people.map((person) => (
              <option key={person.id} value={person.id}>
                {person.name} · {person.email}
              </option>
            ))}
          </select>
        </label>
      ) : (
        <input type="hidden" name="ownerId" value={ownerId} />
      )}
      <label>
        Day
        <input name="loggedOn" type="date" required defaultValue={day} />
      </label>
      <label>
        Activity
        <input name="activity" required minLength={2} maxLength={80} list="activity-hints" defaultValue={session?.activity || ""} />
        <datalist id="activity-hints">
          {ACTIVITY_HINTS.map((hint) => (
            <option key={hint} value={hint} />
          ))}
        </datalist>
      </label>
      <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
        <legend>Effort score you choose, from 1 to 10</legend>
        <div className="effort-picks">
          {Array.from({ length: 10 }, (_, index) => {
            const value = index + 1;
            return (
              <label key={value}>
                <input type="radio" name="effort" value={value} required defaultChecked={session ? session.effort === value : value === 5} />
                {value}
              </label>
            );
          })}
        </div>
      </fieldset>
      <label>
        What you want to remember
        <textarea name="context" maxLength={400} defaultValue={session?.context || ""} placeholder="Your own words. Not a plan." />
      </label>
      <p className="muted">
        Saving queues an EFFORT_NOTE job. A 9 or 10 files “Ease off and stop if you feel unwell.” A 5 or under files “The
        session was moderate.” The job does not write a training plan or a heart-rate zone.
      </p>
      <button className="btn btn-lime" type="submit" disabled={pending}>
        {pending ? "Saving…" : session ? "Update session" : "Log session"}
      </button>
    </form>
  );
}
