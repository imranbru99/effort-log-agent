import { Disclaimer } from "@/components/disclaimer";
import { PageIntro } from "@/components/bits";
import { DISCLAIMER } from "@/lib/copy";

export const metadata = { title: "Disclaimer" };

export default function DisclaimerPage() {
  return (
    <article className="wrap prose" style={{ padding: "2rem 0 3rem" }}>
      <PageIntro kicker="Disclaimer" title="A personal mark, nothing more" lede={DISCLAIMER} />
      <p>
        Stop the session if you feel unwell, dizzy, in pain, or unlike yourself. Effort Mark will not notice that for you.
        The high-score sentence is a reminder attached to a number you typed.
      </p>
      <Disclaimer />
    </article>
  );
}
