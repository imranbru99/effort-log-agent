import { PageIntro, Flash } from "@/components/bits";
import { ContactForm } from "@/components/forms";
import { one } from "@/lib/format";
import { getSessionUser } from "@/server/session";

export const metadata = { title: "Contact" };

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = await searchParams;
  const user = await getSessionUser();
  return (
    <article className="wrap" style={{ padding: "2rem 0 3rem" }}>
      <PageIntro
        kicker="Contact"
        title="Write to the studio"
        lede="Product mail for this demo goes to the address in the footer. For the software author, use me@imrandev.bd."
      />
      <Flash saved={one(query.saved)} savedMessage="Message received. The studio desk can read it." />
      <ContactForm name={user?.name || ""} email={user?.email || ""} />
    </article>
  );
}
