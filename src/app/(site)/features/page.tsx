import { Disclaimer } from "@/components/disclaimer";
import { PageIntro } from "@/components/bits";

export const metadata = { title: "Features" };

const FEATURES = [
  ["Personal log", "Each member sees their own sessions unless a desk role has read-all permission."],
  ["Chosen score", "Radios from 1 to 10. The value is stored as the integer you picked."],
  ["EFFORT_NOTE", "A Job row files the sentence that matches the score, when noteEnabled is on."],
  ["Bands", "High marks (9–10), moderate marks (1–5), and middle marks (6–8) each have a list."],
  ["Week and calendar", "The last seven days and a month grid, drawn from the dates you entered."],
  ["Activity board", "Sessions grouped by the activity name, so repeats sit together."],
  ["CSV", "Download your rows, or every row if your role may export the studio."],
  ["Notices", "Optional alerts when a filed note changes. Turn them off on your profile."],
  ["Roles", "Admin, staff, and member. Staff cannot edit roles or delete users."],
];

export default function FeaturesPage() {
  return (
    <article className="wrap" style={{ padding: "2rem 0 3rem" }}>
      <PageIntro kicker="Features" title="What the log actually keeps" lede="A short list of the tools on the board. None of them writes a workout." />
      <div className="card-grid">
        {FEATURES.map(([title, body]) => (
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
