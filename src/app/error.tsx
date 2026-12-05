"use client";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="main" className="wrap" style={{ padding: "2rem 0" }}>
      <p className="kicker">Effort Mark</p>
      <h1>This page did not open</h1>
      <p>The log hit a problem while drawing this view. Nothing on this screen is a training plan or a heart-rate reading.</p>
      {error.digest ? <p className="muted">Reference {error.digest}</p> : null}
      <button className="btn btn-lime" type="button" onClick={() => reset()}>
        Try again
      </button>
    </main>
  );
}
