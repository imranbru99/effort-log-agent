import { Disclaimer } from "@/components/disclaimer";
import { PageIntro } from "@/components/bits";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <article className="wrap prose" style={{ padding: "2rem 0 3rem" }}>
      <PageIntro
        kicker="About"
        title="A log for the score you already know"
        lede="Effort Mark started as a studio board: charcoal paper, a lime tick, and a number the person wrote themselves."
      />
      <p>
        People already know when a session felt ordinary and when it felt like too much. The product keeps that judgment
        next to the activity name. It does not replace a coach, a clinician, or a training plan, and it does not invent one.
      </p>
      <p>
        The desk is small on purpose. Members write their own lines. Staff can help with accounts, the journal, and the
        EFFORT_NOTE queue. Only an admin can change role permissions or delete an account.
      </p>
      <p>
        The public site, the personal log, and the studio desk share one SQLite file. Notes are sentences tied to the score,
        not charts of heart rate. If you want a record you can carry, export a CSV.
      </p>
      <Disclaimer />
    </article>
  );
}
