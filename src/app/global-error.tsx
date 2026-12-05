"use client";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "Segoe UI, sans-serif", background: "#121511", color: "#f4f7ea", padding: "2rem" }}>
        <h1>Effort Mark needs a moment</h1>
        <p>The page failed before it could render. This is not medical advice and it does not set a workout.</p>
        {error.digest ? <p>Reference {error.digest}</p> : null}
        <button type="button" onClick={() => reset()}>
          Try again
        </button>
      </body>
    </html>
  );
}
