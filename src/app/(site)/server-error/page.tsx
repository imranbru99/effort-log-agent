import Link from "next/link";
import { PageIntro } from "@/components/bits";

export const metadata = { title: "If a page fails" };

export default function ServerErrorInfoPage() {
  return (
    <article className="wrap prose" style={{ padding: "2rem 0 3rem" }}>
      <PageIntro
        kicker="If a page fails"
        title="The log shows an error screen, not a status code page"
        lede="When a view cannot render, Effort Mark shows a short message and a way to try again. That screen is not a health warning and it does not score your effort."
      />
      <p>
        A failed page does not change stored sessions. Sign in again if the cookie expired. If the database file is missing,
        run the migrate and seed steps in the README, then reload.
      </p>
      <p>
        <Link href="/">Return to the front page</Link>
      </p>
    </article>
  );
}
