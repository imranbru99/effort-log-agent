import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { deletePlan, savePlan } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Pricing desk" };

export default async function AdminPricingPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("content.write");
  const query = await searchParams;
  const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <>
      <h1>Pricing</h1>
      <Flash saved={one(query.saved)} error={one(query.error)} savedMessage="Tiers updated." />
      <p className="muted">One feature per line. Do not sell coaching, zones, or medical review.</p>
      {plans.map((plan) => (
        <form key={plan.id} action={savePlan} className="fields panel" style={{ marginBottom: "0.8rem" }}>
          <input type="hidden" name="id" value={plan.id} />
          <label>
            Name
            <input name="name" defaultValue={plan.name} required />
          </label>
          <label>
            Price
            <input name="price" defaultValue={plan.price} required />
          </label>
          <label>
            Period
            <input name="period" defaultValue={plan.period} />
          </label>
          <label>
            Description
            <textarea name="description" defaultValue={plan.description} />
          </label>
          <label>
            Features
            <textarea name="features" defaultValue={plan.features} />
          </label>
          <label>
            Sort
            <input name="sortOrder" type="number" defaultValue={plan.sortOrder} />
          </label>
          <label className="check">
            <input type="checkbox" name="highlighted" defaultChecked={plan.highlighted} />
            Highlight on the public page
          </label>
          <button className="btn btn-lime" type="submit">
            Save tier
          </button>
        </form>
      ))}
      {plans.map((plan) => (
        <form key={`${plan.id}-delete`} action={deletePlan}>
          <input type="hidden" name="id" value={plan.id} />
          <button className="btn btn-ghost" type="submit">
            Remove {plan.name}
          </button>
        </form>
      ))}
      <h2>New tier</h2>
      <form action={savePlan} className="fields">
        <label>
          Name
          <input name="name" required />
        </label>
        <label>
          Price
          <input name="price" required />
        </label>
        <label>
          Period
          <input name="period" defaultValue="per month" />
        </label>
        <label>
          Description
          <textarea name="description" />
        </label>
        <label>
          Features
          <textarea name="features" placeholder="One line each" />
        </label>
        <label>
          Sort
          <input name="sortOrder" type="number" defaultValue={plans.length + 1} />
        </label>
        <label className="check">
          <input type="checkbox" name="highlighted" />
          Highlight
        </label>
        <button className="btn btn-lime" type="submit">
          Add tier
        </button>
      </form>
    </>
  );
}
