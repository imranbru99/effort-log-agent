import { prisma } from "@/lib/db";
import { bandFor } from "@/lib/copy";

export const metadata = { title: "Charts" };

export default async function ChartsPage() {
  const rows = await prisma.session.findMany({ select: { effort: true } });
  const counts = Array.from({ length: 10 }, (_, index) => rows.filter((row) => row.effort === index + 1).length);
  const max = Math.max(1, ...counts);
  const bands = {
    hard: rows.filter((row) => bandFor(row.effort) === "hard").length,
    middle: rows.filter((row) => bandFor(row.effort) === "middle").length,
    moderate: rows.filter((row) => bandFor(row.effort) === "moderate").length,
  };
  return (
    <>
      <h1>Score chart</h1>
      <p className="muted">
        High {bands.hard} · Middle {bands.middle} · Moderate {bands.moderate}. Bars count the scores people chose. They are not a training load.
      </p>
      <div className="bars">
        {counts.map((count, index) => (
          <div key={index} className="bar-line">
            <span>{index + 1}/10</span>
            <div className="bar-track">
              <div className="bar-fill" style={{ width: `${(count / max) * 100}%` }} />
            </div>
            <span>{count}</span>
          </div>
        ))}
      </div>
    </>
  );
}
