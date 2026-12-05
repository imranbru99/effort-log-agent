import bcrypt from "bcryptjs";
import { EASE_NOTE, MIDDLE_NOTE, MODERATE_NOTE } from "../src/lib/copy";
import { addDays, todayStamp } from "../src/lib/dates";
import { prisma } from "../src/lib/db";
import { processDueJobs } from "../src/lib/jobs";
import { PERMISSIONS, STAFF_EXCLUDED, USER_PERMISSIONS } from "../src/lib/permissions";

function article(blocks: string[]) {
  return blocks.join("\n\n");
}

async function main() {
  await prisma.job.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.auditLog.deleteMany();
  await prisma.session.deleteMany();
  await prisma.contactMessage.deleteMany();
  await prisma.rolePermission.deleteMany();
  await prisma.user.deleteMany();
  await prisma.permission.deleteMany();
  await prisma.role.deleteMany();
  await prisma.mediaAsset.deleteMany();
  await prisma.setting.deleteMany();
  await prisma.blogPost.deleteMany();
  await prisma.testimonial.deleteMany();
  await prisma.pricingPlan.deleteMany();

  const permissionRows = [];
  for (const item of PERMISSIONS) {
    permissionRows.push(await prisma.permission.create({ data: item }));
  }
  const excluded = new Set<string>(STAFF_EXCLUDED);
  const userKeys = new Set<string>(USER_PERMISSIONS);

  const adminRole = await prisma.role.create({
    data: {
      name: "ADMIN",
      description: "Full control of this Effort Mark install, including role permissions, account deletion, the noteEnabled flag, and every log.",
    },
  });
  const staffRole = await prisma.role.create({
    data: {
      name: "STAFF",
      description: "Studio desk. Edit sessions, run EFFORT_NOTE, and manage the journal. Cannot edit roles or delete accounts.",
    },
  });
  const userRole = await prisma.role.create({
    data: {
      name: "USER",
      description: "Personal effort log. Name your own activities, choose a score from 1 to 10, and read the note filed from that score.",
    },
  });

  await prisma.rolePermission.createMany({
    data: permissionRows.map((permission) => ({ roleId: adminRole.id, permissionId: permission.id })),
  });
  await prisma.rolePermission.createMany({
    data: permissionRows
      .filter((permission) => !excluded.has(permission.key))
      .map((permission) => ({ roleId: staffRole.id, permissionId: permission.id })),
  });
  await prisma.rolePermission.createMany({
    data: permissionRows
      .filter((permission) => userKeys.has(permission.key))
      .map((permission) => ({ roleId: userRole.id, permissionId: permission.id })),
  });

  const staffPerms = await prisma.rolePermission.findMany({
    where: { roleId: staffRole.id },
    include: { permission: true },
  });
  const staffKeys = new Set(staffPerms.map((row) => row.permission.key));
  if (staffKeys.has("users.delete") || staffKeys.has("roles.write")) {
    throw new Error("Staff must not receive users.delete or roles.write.");
  }

  const [adminHash, staffHash, userHash] = await Promise.all([
    bcrypt.hash("Admin12345!", 10),
    bcrypt.hash("Staff12345!", 10),
    bcrypt.hash("User12345!", 10),
  ]);

  const admin = await prisma.user.create({
    data: {
      email: "admin@effortmark.test",
      passwordHash: adminHash,
      name: "Mara Voss",
      phone: "0117 000 410",
      address: "18 Lime Wharf, Bristol",
      roleId: adminRole.id,
    },
  });
  const staff = await prisma.user.create({
    data: {
      email: "staff@effortmark.test",
      passwordHash: staffHash,
      name: "Jules Okonkwo",
      phone: "0117 000 414",
      address: "18 Lime Wharf, Bristol",
      roleId: staffRole.id,
    },
  });
  const member = await prisma.user.create({
    data: {
      email: "user@effortmark.test",
      passwordHash: userHash,
      name: "Ren Patel",
      phone: "0117 000 418",
      address: "6 Ferry Steps, Bristol",
      roleId: userRole.id,
    },
  });

  const today = todayStamp();
  const hard = await prisma.session.create({
    data: {
      userId: member.id,
      loggedOn: addDays(today, -2),
      activity: "Quarry steps with a loaded pack",
      effort: 10,
      context: "Legs shook on the last flight. I stopped at the gate.",
    },
  });
  const easy = await prisma.session.create({
    data: {
      userId: member.id,
      loggedOn: addDays(today, -1),
      activity: "Slow loop past the bakery",
      effort: 3,
      context: "Flat pavement, no hurry, stopped for a bun.",
    },
  });
  const middle = await prisma.session.create({
    data: {
      userId: member.id,
      loggedOn: addDays(today, -3),
      activity: "Studio strength hour",
      effort: 7,
      context: "Room was warm. I left when the clock did.",
    },
  });
  await prisma.session.create({
    data: {
      userId: member.id,
      loggedOn: addDays(today, -5),
      activity: "Yard clearing along the fence",
      effort: 5,
      context: "Branches only. Stopped when the barrow was full.",
    },
  });
  await prisma.session.create({
    data: {
      userId: member.id,
      loggedOn: addDays(today, -6),
      activity: "Hill repeat above the quarry",
      effort: 9,
      context: "Second climb felt sharp. I walked the rest down.",
    },
  });
  const staffEasy = await prisma.session.create({
    data: {
      userId: staff.id,
      loggedOn: addDays(today, -1),
      activity: "Canal walk before the desk opened",
      effort: 4,
      context: "Towpath, one lock, back before mail.",
    },
  });

  if (hard.effort < 9 || easy.effort > 5 || staffEasy.effort > 5 || middle.effort < 6 || middle.effort > 8) {
    throw new Error("Seed scores do not match the hard, easy, and middle bands.");
  }

  const seeded = await prisma.session.findMany({ select: { id: true } });
  for (const row of seeded) {
    await prisma.job.create({
      data: {
        type: "EFFORT_NOTE",
        payload: JSON.stringify({ sessionId: row.id }),
        status: "pending",
        createdById: admin.id,
      },
    });
  }
  const summary = await processDueJobs();
  if (summary.failed) throw new Error("Seed EFFORT_NOTE jobs failed.");

  const hardAfter = await prisma.session.findUnique({ where: { id: hard.id } });
  const easyAfter = await prisma.session.findUnique({ where: { id: easy.id } });
  const middleAfter = await prisma.session.findUnique({ where: { id: middle.id } });
  if (hardAfter?.note !== EASE_NOTE) throw new Error("Hard session did not file the ease-off note.");
  if (easyAfter?.note !== MODERATE_NOTE) throw new Error("Easy session did not file the moderate note.");
  if (middleAfter?.note !== MIDDLE_NOTE) throw new Error("Middle session did not file the middle note.");

  await prisma.setting.createMany({
    data: [
      { key: "companyName", value: "Effort Mark" },
      { key: "supportEmail", value: "hello@effortmark.test" },
      { key: "logName", value: "Personal effort log" },
      { key: "noteEnabled", value: "true" },
    ],
  });

  await prisma.mediaAsset.create({
    data: {
      name: "Mark glyph",
      path: "/mark.svg",
      mime: "image/svg+xml",
      note: "Charcoal board with lime bars. Used on the public site.",
    },
  });

  await prisma.testimonial.createMany({
    data: [
      {
        name: "Idris Hale",
        role: "Keeps a paper twin of the log",
        quote: "I write the number I already feel. The page does not tell me what to do tomorrow.",
        sortOrder: 1,
      },
      {
        name: "Noor Elamin",
        role: "Logs the commute",
        quote: "A four on the ride home stays a moderate note. Nobody turned it into a training week.",
        sortOrder: 2,
      },
      {
        name: "Samir Cole",
        role: "Stops at nine",
        quote: "When I marked a ten on the steps, the line said to ease off if I felt unwell. That was the whole message.",
        sortOrder: 3,
      },
    ],
  });

  await prisma.pricingPlan.createMany({
    data: [
      {
        name: "Field notes",
        price: "£0",
        period: "to start",
        description: "A personal log for one person. Scores stay the numbers you choose.",
        features: "Own sessions\nCSV of your rows\nEffort notes from the score",
        sortOrder: 1,
      },
      {
        name: "Club board",
        price: "£8",
        period: "per month",
        description: "The same log, with the week, the calendar, and notices when a note is filed.",
        features: "Everything in Field notes\nWeek and calendar\nOptional notices\nNo coaching and no zones",
        highlighted: true,
        sortOrder: 2,
      },
      {
        name: "Studio desk",
        price: "£24",
        period: "per month",
        description: "For a small desk that helps people keep their own marks. Not a coaching product.",
        features: "Shared read of logs\nEFFORT_NOTE queue\nJournal and messages\nStaff still cannot delete accounts",
        sortOrder: 3,
      },
    ],
  });

  await prisma.blogPost.create({
    data: {
      slug: "the-number-is-yours",
      title: "The number is yours",
      excerpt: "Effort Mark does not calculate a score from pace, load, or a pulse. You pick 1 to 10.",
      authorName: "Mara Voss",
      published: true,
      content: article([
        "A quarry step and a bakery loop can share a week. They should not share a formula. The person who did the thing is the one who knows whether it felt like a three or a ten.",
        "Effort Mark stores that choice next to the activity name. A nine or a ten files a short line: ease off and stop if you feel unwell. A five or under files that the session was moderate.",
        "Nothing in between becomes a plan. The middle scores stay a record that you marked the day in the centre of your own scale.",
      ]),
    },
  });
  await prisma.blogPost.create({
    data: {
      slug: "what-a-high-mark-is-for",
      title: "What a high mark is for",
      excerpt: "A 9 or 10 is not a badge and it is not an instruction to repeat the session.",
      authorName: "Jules Okonkwo",
      published: true,
      content: article([
        "People sometimes want a high number to mean they should chase the same session again. That is the opposite of what the note says.",
        "When the score is 9 or 10, the filed sentence is to ease off and stop if you feel unwell. It does not name a heart-rate zone. It does not schedule a recovery day. It does not tell you the next workout.",
        "If you feel unwell, the log is the wrong place to decide what happens next. Stop, and talk to someone qualified.",
      ]),
    },
  });
  await prisma.blogPost.create({
    data: {
      slug: "moderate-means-the-score-you-chose",
      title: "Moderate means the score you chose",
      excerpt: "Five and under share one sentence. The sentence is a label, not a prescription to do more.",
      authorName: "Ren Patel",
      published: true,
      content: article([
        "An easy loop past the bakery can be a three. Yard work can be a five. Both file the same note: the session was moderate.",
        "That wording is deliberate. The log is not praising the day and it is not asking you to add intensity. It is repeating the band your number already sits in.",
        "If you want a coach, hire a coach. Effort Mark will keep the mark and leave the programme alone.",
      ]),
    },
  });

  await prisma.contactMessage.create({
    data: {
      name: "Leah Quinn",
      email: "leah.quinn@example.com",
      subject: "Does the log set zones?",
      message: "I want a place to write how a walk felt. I do not want heart-rate zones or a plan. Is that what the note does?",
    },
  });

  await prisma.auditLog.create({
    data: {
      actorId: admin.id,
      action: "seed.finish",
      entity: "Setting",
      detail: "Seeded Effort Mark with a hard session and an easy session. noteEnabled=true.",
    },
  });
}

main()
  .catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
