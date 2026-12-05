import { PageIntro } from "@/components/bits";

export const metadata = { title: "Accessibility" };

export default function AccessibilityPage() {
  return (
    <article className="wrap prose" style={{ padding: "2rem 0 3rem" }}>
      <PageIntro
        kicker="Access"
        title="Charcoal and lime, with a readable body"
        lede="The board uses a dark charcoal field and a lime accent. Body text stays light on dark, or dark on chalk, so the accent is not the only way to read."
      />
      <p>
        Pages use one main landmark, a skip link, and visible focus. The effort score is a group of radio buttons with
        numbers, not colour alone. Tables include headers. Forms label every field. A chalk theme is available from the
        header if the dark board is hard to use.
      </p>
      <p>
        If a screen blocks you, write via the contact form and name the page. The studio can adjust contrast and labels
        without turning the log into a different product.
      </p>
    </article>
  );
}
