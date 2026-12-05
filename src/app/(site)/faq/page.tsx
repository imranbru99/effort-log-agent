import { Disclaimer } from "@/components/disclaimer";
import { PageIntro } from "@/components/bits";
import { EASE_NOTE, MODERATE_NOTE } from "@/lib/copy";

export const metadata = { title: "FAQ" };

const QA = [
  ["Who chooses the score?", "You do. It is a whole number from 1 to 10. The app does not compute it from pace, load, or a sensor."],
  ["What does a 9 or 10 file?", `The note says “${EASE_NOTE}” That is a caution tied to the score you chose. It is not a diagnosis.`],
  ["What does a 5 or under file?", `The note says “${MODERATE_NOTE}” An easy day and a middling day in that range share that sentence.`],
  ["What about 6, 7, and 8?", "Those stay a middle mark. The sentence says you chose a middle score and that the log does not set a next session."],
  ["Does this set heart-rate zones?", "No. Effort Mark does not read a heart rate and does not publish zones."],
  ["Does this prescribe a training plan?", "No. There is no weekly programme, no progression, and no next workout."],
  ["What is noteEnabled?", "A studio setting. When it is off, EFFORT_NOTE records a skip and does not write or clear the stored note."],
  ["Can staff delete a user or edit roles?", "No. Those actions check for an admin on the server, and the staff role is seeded without those permissions."],
];

export default function FaqPage() {
  return (
    <article className="wrap" style={{ padding: "2rem 0 3rem" }}>
      <PageIntro kicker="FAQ" title="Straight answers" lede="The questions people ask before they trust a number they typed themselves." />
      {QA.map(([question, answer]) => (
        <section key={question} className="panel" style={{ marginBottom: "0.7rem" }}>
          <h2>{question}</h2>
          <p>{answer}</p>
        </section>
      ))}
      <Disclaimer />
    </article>
  );
}
