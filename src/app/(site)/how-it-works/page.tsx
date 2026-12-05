import Link from "next/link";
import { Disclaimer } from "@/components/disclaimer";
import { PageIntro } from "@/components/bits";
import { EASE_NOTE, MODERATE_NOTE } from "@/lib/copy";

export const metadata = { title: "How it works" };

export default function HowItWorksPage() {
  return (
    <article className="wrap prose" style={{ padding: "2rem 0 3rem" }}>
      <PageIntro
        kicker="How it works"
        title="Three fields, then one job"
        lede="A session is a day, an activity, and an effort score from 1 to 10. The note is written by a job, not typed as advice."
      />
      <ol>
        <li>Sign in and open a new session. The day cannot sit in the future.</li>
        <li>Name the activity. Suggestions are labels other people have used. They are not a schedule.</li>
        <li>Choose the score. 9 or 10 files “{EASE_NOTE}” 5 or under files “{MODERATE_NOTE}”</li>
        <li>Saving enqueues EFFORT_NOTE and runs due jobs, so the sentence is on the session when you land.</li>
        <li>If an admin turns noteEnabled off, the job records a skip and does not replace the stored note.</li>
      </ol>
      <p>
        Read the bands on <Link href="/scale">the scale</Link> or the limits on <Link href="/boundaries">boundaries</Link>.
      </p>
      <Disclaimer />
    </article>
  );
}
