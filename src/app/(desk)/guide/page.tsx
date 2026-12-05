import { PageIntro } from "@/components/bits";
import { EASE_NOTE, MODERATE_NOTE } from "@/lib/copy";
import { noteEnabled } from "@/lib/settings";

export const metadata = { title: "How to log" };

export default async function GuidePage() {
  const enabled = await noteEnabled();
  return (
    <article className="prose">
      <PageIntro
        kicker="How to log"
        title="Write the day the way it felt"
        lede="Pick a past or present day, name the activity, and choose 1 to 10. Leave the context line for anything you want to remember in your own words."
      />
      <p>A score of 9 or 10 files “{EASE_NOTE}”</p>
      <p>A score of 5 or under files “{MODERATE_NOTE}”</p>
      <p>
        noteEnabled is {enabled ? "on" : "off"}. When it is off, saving still queues EFFORT_NOTE, and the job records that it
        skipped the rewrite.
      </p>
      <p>Do not use the score to build a training week or to place yourself in a heart-rate zone. The log will not do that for you.</p>
    </article>
  );
}
