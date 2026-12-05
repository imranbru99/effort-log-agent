import Link from "next/link";

export const metadata = { title: "Not allowed" };

export default function ForbiddenPage() {
  return (
    <main id="main" className="wrap" style={{ padding: "3rem 0" }}>
      <p className="kicker">Studio desk</p>
      <h1>That action stays with an admin</h1>
      <p className="lede">
        Staff can run the log, the journal, and EFFORT_NOTE jobs. Staff cannot edit role permissions or delete accounts.
      </p>
      <Link className="btn btn-lime" href="/dashboard">
        Back to the log
      </Link>
    </main>
  );
}
