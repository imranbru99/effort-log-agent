import { Disclaimer } from "@/components/disclaimer";
import { PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";

export const metadata = { title: "Pricing" };

export default async function PricingPage() {
  const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <article className="wrap" style={{ padding: "2rem 0 3rem" }}>
      <PageIntro
        kicker="Pricing"
        title="Pay for the log, not for a plan"
        lede="Tiers cover storage and desk help. They do not include coaching, zones, or medical review."
      />
      <div className="plan-grid">
        {plans.map((plan) => (
          <article key={plan.id} className="card" style={plan.highlighted ? { outline: "2px solid var(--lime)" } : undefined}>
            <p className="kicker">
              {plan.price} {plan.period}
            </p>
            <h2>{plan.name}</h2>
            <p>{plan.description}</p>
            <ul>
              {plan.features.split("\n").filter(Boolean).map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <Disclaimer />
    </article>
  );
}
