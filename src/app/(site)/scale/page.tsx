import { Disclaimer } from "@/components/disclaimer";
import { PageIntro } from "@/components/bits";
import { EASE_NOTE, MIDDLE_NOTE, MODERATE_NOTE } from "@/lib/copy";

export const metadata = { title: "The scale" };

const ROWS = [
  ["1", "Moderate mark", MODERATE_NOTE],
  ["2", "Moderate mark", MODERATE_NOTE],
  ["3", "Moderate mark", MODERATE_NOTE],
  ["4", "Moderate mark", MODERATE_NOTE],
  ["5", "Moderate mark", MODERATE_NOTE],
  ["6", "Middle mark", MIDDLE_NOTE],
  ["7", "Middle mark", MIDDLE_NOTE],
  ["8", "Middle mark", MIDDLE_NOTE],
  ["9", "High mark", EASE_NOTE],
  ["10", "High mark", EASE_NOTE],
] as const;

export default function ScalePage() {
  return (
    <article className="wrap" style={{ padding: "2rem 0 3rem" }}>
      <PageIntro
        kicker="The scale"
        title="1 to 10, chosen by you"
        lede="The score is not calculated from a watch, a pace, or a heart-rate zone. You pick the number that matches how the session felt."
      />
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Score</th>
              <th>Band</th>
              <th>Note the job files</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map(([score, band, note]) => (
              <tr key={score}>
                <td>{score}</td>
                <td>{band}</td>
                <td>{note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Disclaimer />
    </article>
  );
}
