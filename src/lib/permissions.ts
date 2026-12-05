export const PERMISSIONS = [
  {
    key: "sessions.read.own",
    name: "Read own marks",
    description: "View the signed-in person's activities, effort scores, and filed notes.",
  },
  {
    key: "sessions.write.own",
    name: "Edit own marks",
    description: "Add, update, and remove the signed-in person's sessions.",
  },
  {
    key: "sessions.read.all",
    name: "Read every log",
    description: "View sessions for every person on this install.",
  },
  {
    key: "sessions.write.all",
    name: "Edit every log",
    description: "Add, update, and remove sessions for any person.",
  },
  {
    key: "users.read",
    name: "Read accounts",
    description: "View the account directory.",
  },
  {
    key: "users.write",
    name: "Edit accounts",
    description: "Create accounts and update names, contact details, and roles. Staff cannot assign the admin role.",
  },
  {
    key: "users.delete",
    name: "Delete accounts",
    description: "Remove an account and its effort log. Admins only.",
  },
  {
    key: "roles.write",
    name: "Edit roles",
    description: "Change which permissions a role holds. Admins only.",
  },
  {
    key: "jobs.read",
    name: "Read jobs",
    description: "View the EFFORT_NOTE queue.",
  },
  {
    key: "jobs.process",
    name: "Process jobs",
    description: "Run due EFFORT_NOTE jobs and enqueue a session.",
  },
  {
    key: "settings.write",
    name: "Edit settings",
    description: "Change install settings, including the noteEnabled flag.",
  },
  {
    key: "blog.write",
    name: "Edit the journal",
    description: "Publish and edit journal posts.",
  },
  {
    key: "content.write",
    name: "Edit site content",
    description: "Edit pricing tiers, quotes, and the media register.",
  },
  {
    key: "notifications.read",
    name: "Read all notices",
    description: "View in-app notices across accounts.",
  },
  {
    key: "audit.read",
    name: "Read the audit log",
    description: "View the audit trail.",
  },
  {
    key: "export.sessions",
    name: "Export every log",
    description: "Download a CSV of every person's sessions.",
  },
  {
    key: "messages.read",
    name: "Read contact messages",
    description: "View messages sent from the public contact form.",
  },
] as const;

export type PermissionKey = (typeof PERMISSIONS)[number]["key"];

export const STAFF_EXCLUDED: PermissionKey[] = ["users.delete", "roles.write"];

export const USER_PERMISSIONS: PermissionKey[] = ["sessions.read.own", "sessions.write.own"];

export function can(user: { role: string; permissions: string[] }, permission: string) {
  return user.role === "ADMIN" || user.permissions.includes(permission);
}

export function isDeskRole(role: string) {
  return role === "ADMIN" || role === "STAFF";
}

export function isAdmin(user: { role: string }) {
  return user.role === "ADMIN";
}
