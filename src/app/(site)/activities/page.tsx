import { Disclaimer } from "@/components/disclaimer";
import { PageIntro } from "@/components/bits";

export const metadata = { title: "Activities" };

const ITEMS = [
  ["Canal walk", "A flat outing people log when the point was time outside, not a target pace."],
  ["Quarry steps", "A steep repeat. A high score here is still your mark, and a 9 or 10 only asks you to ease off if you feel unwell."],
  ["Studio strength", "A room session. The log stores the name. It does not list sets, loads, or a next week."],
  ["Yard clearing", "Work around the house. Effort can be high without being sport."],
  ["Pool lengths", "Time in the water, named by you. No stroke plan is attached."],
  ["Commute ride", "The trip you already take. Scoring it does not turn the commute into training."],
  ["Dance hour", "A class or a kitchen floor. The score is how it felt, not a syllabus."],
  ["Climbing wall", "Boulders or routes you choose to mention. The note never assigns a grade."],
];

export default function ActivitiesPage() {
  return (
    <article className="wrap" style={{ padding: "2rem 0 3rem" }}>
      <PageIntro
        kicker="Activities"
        title="Names people type"
        lede="These labels are examples, not a programme. Type anything that fits in eighty characters. The activity field is yours."
      />
      <div className="card-grid">
        {ITEMS.map(([title, body]) => (
          <article key={title} className="card">
            <h2>{title}</h2>
            <p>{body}</p>
          </article>
        ))}
      </div>
      <Disclaimer />
    </article>
  );
}
