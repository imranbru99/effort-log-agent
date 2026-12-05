import { Flash, PageIntro } from "@/components/bits";
import { PasswordForm } from "@/components/forms";
import { one } from "@/lib/format";

export const metadata = { title: "Preferences" };

export default async function SettingsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = await searchParams;
  return (
    <>
      <PageIntro
        kicker="Preferences"
        title="Password"
        lede="Notices for filed notes live on your profile. The noteEnabled flag is a studio setting, not a personal one."
      />
      <Flash saved={one(query.saved)} savedMessage="Password updated." />
      <PasswordForm />
    </>
  );
}
