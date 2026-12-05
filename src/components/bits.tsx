import Link from "next/link";
import { errorText } from "@/lib/format";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="brand" style={light ? { color: "inherit" } : undefined}>
      <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
        <rect width="36" height="36" rx="8" fill="#1c2118" />
        <rect x="6" y="22" width="4" height="8" rx="1" fill="#d6ff4a" />
        <rect x="12" y="16" width="4" height="14" rx="1" fill="#d6ff4a" />
        <rect x="18" y="11" width="4" height="19" rx="1" fill="#d6ff4a" />
        <rect x="24" y="7" width="4" height="23" rx="1" fill="#d6ff4a" />
      </svg>
      <strong>
        Effort <span>Mark</span>
      </strong>
    </Link>
  );
}

export function PageIntro({ kicker, title, lede }: { kicker: string; title: string; lede?: string }) {
  return (
    <header>
      <p className="kicker">{kicker}</p>
      <h1>{title}</h1>
      {lede ? <p className="lede">{lede}</p> : null}
    </header>
  );
}

export function Flash({
  saved,
  error,
  savedMessage,
}: {
  saved?: string;
  error?: string;
  savedMessage: string;
}) {
  return (
    <>
      {saved ? (
        <p className="note-ok" role="status">
          {savedMessage}
        </p>
      ) : null}
      {errorText(error) ? (
        <p className="note-bad" role="alert">
          {errorText(error)}
        </p>
      ) : null}
    </>
  );
}

export function Empty({ title, body, href, action }: { title: string; body: string; href?: string; action?: string }) {
  return (
    <div className="panel">
      <h2>{title}</h2>
      <p className="muted">{body}</p>
      {href && action ? (
        <Link className="btn btn-lime" href={href}>
          {action}
        </Link>
      ) : null}
    </div>
  );
}
