import { PageIntro } from "@/components/bits";

export const metadata = { title: "Terms" };

export default function TermsPage() {
  return (
    <article className="wrap prose" style={{ padding: "2rem 0 3rem" }}>
      <PageIntro kicker="Terms" title="Use the log as a log" lede="Effort Mark is a record of activities and scores you enter. It is not a coaching service." />
      <p>
        You are responsible for the activity name and the score you choose. A high mark files a short caution to ease off and
        stop if you feel unwell. That sentence is not a medical assessment and it is not permission to keep going.
      </p>
      <p>
        Do not use the product to build a training plan, to set heart-rate zones, or to decide whether someone is fit to
        exercise. If you feel unwell, stop and seek qualified help. Studio staff may edit content and run jobs. They may not
        delete accounts or rewrite role permissions.
      </p>
      <p>Demo passwords in the README are for this sample install. Change them before any shared deployment.</p>
    </article>
  );
}
