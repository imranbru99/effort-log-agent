import Link from "next/link";
import { Disclaimer } from "@/components/disclaimer";
import { EASE_NOTE, MODERATE_NOTE } from "@/lib/copy";
import { prisma } from "@/lib/db";

export default async function HomePage() {
  const [quotes, plans] = await Promise.all([
    prisma.testimonial.findMany({ where: { published: true }, orderBy: { sortOrder: "asc" }, take: 3 }),
    prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" }, take: 3 }),
  ]);

  return (
    <div className="wrap">
      <section className="hero">
        <div>
          <p className="kicker">Personal effort log</p>
          <h1>You name the activity. You choose the score.</h1>
          <p className="lede">
            Effort Mark keeps a charcoal board of what you did and how hard it felt, on a scale from 1 to 10. The number is
            yours. A 9 or 10 files “{EASE_NOTE}” A 5 or under files “{MODERATE_NOTE}”
          </p>
          <div className="row-actions">
            <Link className="btn btn-lime" href="/register">
              Open a log
            </Link>
            <Link className="btn btn-ghost" href="/scale">
              Read the scale
            </Link>
          </div>
        </div>
        <div className="hero-panel" aria-hidden="true">
          <p className="kicker" style={{ color: "#d6ff4a" }}>
            A mark, not a plan
          </p>
          <div className="scale-row">
            {Array.from({ length: 10 }, (_, index) => {
              const value = index + 1;
              const height = 12 + value * 7;
              return (
                <div key={value} className="scale-cell">
                  <strong style={{ height }} />
                  {value}
                </div>
              );
            })}
          </div>
          <p style={{ marginBottom: 0 }}>9–10 ease off. 1–5 moderate. No heart-rate zones.</p>
        </div>
      </section>

      <section className="card-grid" style={{ margin: "1.5rem 0" }}>
        <article className="card">
          <h2>1. Name it</h2>
          <p>Write the activity in your own words: canal walk, quarry steps, yard clearing, studio hour.</p>
        </article>
        <article className="card">
          <h2>2. Mark it</h2>
          <p>Pick a whole number from 1 to 10. Effort Mark does not measure a pulse or assign a zone.</p>
        </article>
        <article className="card">
          <h2>3. Read the note</h2>
          <p>
            An EFFORT_NOTE job files one sentence from the score you chose. Turn the note off with the noteEnabled flag and
            the job leaves the stored sentence alone.
          </p>
        </article>
      </section>

      <section className="card-grid">
        {quotes.map((quote) => (
          <blockquote key={quote.id} className="card">
            <p>“{quote.quote}”</p>
            <p className="muted">
              {quote.name} · {quote.role}
            </p>
          </blockquote>
        ))}
      </section>

      <section style={{ marginTop: "1.5rem" }}>
        <h2>Tiers</h2>
        <div className="plan-grid">
          {plans.map((plan) => (
            <article key={plan.id} className="card" style={plan.highlighted ? { borderColor: "var(--lime)" } : undefined}>
              <p className="kicker">{plan.price}</p>
              <h3>{plan.name}</h3>
              <p>{plan.description}</p>
            </article>
          ))}
        </div>
        <p>
          <Link href="/pricing">Compare the tiers</Link>
        </p>
      </section>
      <Disclaimer />
    </div>
  );
}
