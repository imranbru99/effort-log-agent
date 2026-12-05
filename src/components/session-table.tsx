import Link from "next/link";
import { EffortMeter } from "@/components/effort-meter";
import { bandFor } from "@/lib/copy";
import { isoDate } from "@/lib/dates";
import { formatDay } from "@/lib/format";
import type { LoadedSession } from "@/lib/sessions";

export function SessionTable({ rows, base }: { rows: LoadedSession[]; base: string }) {
  if (!rows.length) return <p className="muted">No sessions match this view.</p>;
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Day</th>
            <th>Activity</th>
            <th>Effort</th>
            <th>Note</th>
            <th>Person</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const band = bandFor(row.effort);
            return (
              <tr key={row.id}>
                <td>
                  <Link href={`${base}/${row.id}`}>{formatDay(row.loggedOn)}</Link>
                  <div className="muted">{isoDate(row.loggedOn)}</div>
                </td>
                <td>
                  <Link href={`${base}/${row.id}`}>{row.activity}</Link>
                  {row.context ? <div className="muted">{row.context}</div> : null}
                </td>
                <td>
                  <span className={`pill${band === "hard" ? " hard" : ""}`}>{row.effort}/10</span>
                  <div style={{ marginTop: "0.35rem" }}>
                    <EffortMeter effort={row.effort} />
                  </div>
                </td>
                <td>{row.note || "Waiting for EFFORT_NOTE."}</td>
                <td>
                  {row.user.name}
                  <div className="muted">{row.user.email}</div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
