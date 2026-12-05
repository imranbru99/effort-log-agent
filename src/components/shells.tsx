import Link from "next/link";
import { Disclaimer } from "@/components/disclaimer";
import { Logo } from "@/components/bits";
import { ThemeToggle } from "@/components/theme-toggle";
import type { SessionUser } from "@/lib/types";
import { logout } from "@/server/auth-actions";

const PUBLIC = [
  ["/about", "About"],
  ["/how-it-works", "How it works"],
  ["/scale", "The scale"],
  ["/activities", "Activities"],
  ["/features", "Features"],
  ["/pricing", "Pricing"],
  ["/blog", "Journal"],
  ["/faq", "FAQ"],
  ["/contact", "Contact"],
] as const;

export function SiteHeader({ user }: { user: SessionUser | null; companyName: string }) {
  return (
    <header className="mark-bar">
      <div className="mark-bar-inner">
        <Logo light />
        <nav className="mark-nav" aria-label="Public">
          {PUBLIC.map(([href, label]) => (
            <Link key={href} className="mark-link" href={href}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="bar-actions">
          <ThemeToggle />
          {user ? (
            <Link className="btn btn-lime" href="/dashboard">
              Open the log
            </Link>
          ) : (
            <Link className="btn btn-lime" href="/login">
              Sign in
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

export function SiteFooter({ supportEmail }: { supportEmail: string }) {
  return (
    <footer className="site-footer">
      <div className="wrap footer-row">
        <p style={{ maxWidth: "40rem", margin: 0 }}>
          Effort Mark stores the activity and the 1–10 score you choose. A 9 or 10 files “Ease off and stop if you feel
          unwell.” A 5 or under files “The session was moderate.” This is not a training plan and it does not use
          heart-rate zones. Software contact: Imran Ahmed, <a href="mailto:me@imrandev.bd">me@imrandev.bd</a>. Log mail:{" "}
          {supportEmail}.
        </p>
        <nav aria-label="Footer" style={{ display: "flex", gap: "0.8rem", flexWrap: "wrap" }}>
          <Link href="/boundaries">Boundaries</Link>
          <Link href="/disclaimer">Disclaimer</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/accessibility">Access</Link>
          <a href="https://github.com/imranbru99">GitHub</a>
        </nav>
      </div>
    </footer>
  );
}

const DESK = [
  ["/dashboard", "Dashboard"],
  ["/sessions", "Sessions"],
  ["/sessions/new", "Log a session"],
  ["/hard", "High marks"],
  ["/moderate", "Moderate"],
  ["/middle", "Middle marks"],
  ["/week", "This week"],
  ["/calendar", "Calendar"],
  ["/board", "By activity"],
  ["/export", "CSV"],
  ["/guide", "How to log"],
  ["/notifications", "Notices"],
  ["/profile", "Profile"],
  ["/settings", "Preferences"],
] as const;

function activeHref(path: string, links: readonly (readonly [string, string])[]) {
  return links
    .filter(([href]) => path === href || (href !== "/admin" && path.startsWith(`${href}/`)))
    .sort((a, b) => b[0].length - a[0].length)[0]?.[0];
}

export function DeskShell({ user, path, children }: { user: SessionUser; path: string; children: React.ReactNode }) {
  const current = activeHref(path, DESK);
  return (
    <div className="desk">
      <aside className="spine">
        <Logo light />
        <p style={{ margin: "0.8rem 0 0", fontSize: "0.9rem" }}>{user.name}</p>
        <p style={{ margin: 0, opacity: 0.8, fontSize: "0.8rem" }}>{user.role}</p>
        <nav aria-label="Effort log">
          {DESK.map(([href, label]) => (
            <Link key={href} className="nav-link" href={href} aria-current={current === href ? "page" : undefined}>
              {label}
            </Link>
          ))}
          {user.role !== "USER" ? (
            <Link className="nav-link" href="/admin">
              Studio desk
            </Link>
          ) : null}
        </nav>
        <form action={logout} style={{ marginTop: "1rem" }}>
          <button className="btn btn-ghost" type="submit">
            Sign out
          </button>
        </form>
      </aside>
      <div className="sheet">
        <div className="sheet-pad">
          <Disclaimer compact />
          {children}
        </div>
      </div>
    </div>
  );
}

const ADMIN = [
  ["/admin", "Overview"],
  ["/admin/charts", "Charts"],
  ["/admin/sessions", "Sessions"],
  ["/admin/notes", "Effort notes"],
  ["/admin/users", "Accounts"],
  ["/admin/roles", "Roles"],
  ["/admin/permissions", "Permissions"],
  ["/admin/audit", "Audit"],
  ["/admin/jobs", "Jobs"],
  ["/admin/settings", "Settings"],
  ["/admin/blog", "Journal"],
  ["/admin/notifications", "Notices"],
  ["/admin/contacts", "Messages"],
  ["/admin/testimonials", "Quotes"],
  ["/admin/pricing", "Pricing"],
  ["/admin/media", "Media"],
] as const;

export function AdminShell({ user, path, children }: { user: SessionUser; path: string; children: React.ReactNode }) {
  const current = path === "/admin" ? "/admin" : activeHref(path, ADMIN);
  return (
    <div>
      <div className="band">
        <strong>Studio desk</strong>
        <div style={{ display: "flex", gap: "0.6rem", alignItems: "center", flexWrap: "wrap" }}>
          <span>
            {user.name} · {user.role}
          </span>
          <ThemeToggle />
          <Link className="btn btn-ghost" href="/dashboard">
            Back to the log
          </Link>
          <form action={logout}>
            <button className="btn btn-ghost" type="submit">
              Sign out
            </button>
          </form>
        </div>
      </div>
      <div className="desk">
        <aside className="rail">
          <nav aria-label="Studio desk">
            {ADMIN.map(([href, label]) => (
              <Link key={href} className="nav-link" href={href} aria-current={current === href ? "page" : undefined}>
                {label}
              </Link>
            ))}
          </nav>
        </aside>
        <div className="ledger-pad">
          <Disclaimer compact />
          {children}
        </div>
      </div>
    </div>
  );
}
