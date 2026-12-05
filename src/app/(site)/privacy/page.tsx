import { PageIntro } from "@/components/bits";

export const metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <article className="wrap prose" style={{ padding: "2rem 0 3rem" }}>
      <PageIntro kicker="Privacy" title="What this install stores" lede="Effort Mark keeps account details and the sessions you write, in a SQLite file on this install." />
      <p>
        An account holds a name, email, optional phone and address, a password hash, a role, and whether you want a notice
        when a note is filed. A session holds the day, the activity, the score, your own context line, and the note the job
        filed.
      </p>
      <p>
        Sign-in uses an httpOnly cookie signed with jose. The password is hashed with bcrypt. Staff who can read every log
        can see sessions for every person. Members see their own. CSV export of every log requires the export permission.
      </p>
      <p>
        Contact messages are stored for the studio desk. Audit rows record who changed an account, a role, a session, or a
        setting. This demo does not sell the log and does not attach a heart-rate feed.
      </p>
    </article>
  );
}
