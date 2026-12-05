import { prisma } from "@/lib/db";

export async function getSetting(key: string, fallback = "") {
  const row = await prisma.setting.findUnique({ where: { key } });
  return row?.value ?? fallback;
}

export async function noteEnabled() {
  return (await getSetting("noteEnabled", "true")) === "true";
}

export async function publicBrand() {
  const [companyName, supportEmail, logName] = await Promise.all([
    getSetting("companyName", "Effort Mark"),
    getSetting("supportEmail", "hello@effortmark.test"),
    getSetting("logName", "Personal effort log"),
  ]);
  return { companyName, supportEmail, logName };
}
