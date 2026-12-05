import { PageIntro } from "@/components/bits";
import { Disclaimer } from "@/components/disclaimer";

export const metadata = { title: "Boundaries" };

export default function BoundariesPage() {
  return (
    <article className="wrap prose" style={{ padding: "2rem 0 3rem" }}>
      <PageIntro
        kicker="Boundaries"
        title="What Effort Mark will not do"
        lede="The product is deliberately narrow so a score cannot be mistaken for a prescription."
      />
      <ul>
        <li>It does not write a training plan, a mesocycle, or a next session.</li>
        <li>It does not read or store heart rate, and it does not publish zones.</li>
        <li>It does not estimate calories, VO2, or recovery time.</li>
        <li>It does not tell you a score was too low or that you should push higher.</li>
        <li>It does not diagnose illness, injury, or fitness.</li>
      </ul>
      <p>
        The only automatic sentence on a high mark is to ease off and stop if you feel unwell. The only automatic sentence
        on a score of 5 or under is that the session was moderate.
      </p>
      <Disclaimer />
    </article>
  );
}
