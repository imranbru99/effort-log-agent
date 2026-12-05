import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="wrap" style={{ padding: "3rem 0" }}>
      <p className="kicker">Missing page</p>
      <h1>That mark is not on the board</h1>
      <p className="lede">The address does not match a public page, a session, or a studio-desk screen.</p>
      <Link className="btn btn-lime" href="/">
        Back to the front page
      </Link>
    </main>
  );
}
