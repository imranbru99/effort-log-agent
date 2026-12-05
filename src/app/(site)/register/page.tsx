import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { RegisterForm } from "@/components/forms";

export const metadata = { title: "Register" };

export default function RegisterPage() {
  return (
    <article className="wrap" style={{ padding: "2rem 0 3rem", maxWidth: 640 }}>
      <PageIntro
        kicker="Register"
        title="Start a personal log"
        lede="A new account is a member. You can log your own sessions. You cannot edit roles or other people's marks."
      />
      <RegisterForm />
      <p>
        Already have a log? <Link href="/login">Sign in</Link>.
      </p>
    </article>
  );
}
