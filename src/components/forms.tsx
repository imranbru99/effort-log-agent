"use client";

import { useActionState } from "react";
import { changePassword, updateProfile } from "@/server/account-actions";
import { savePost, saveUser } from "@/server/admin-actions";
import { login, register } from "@/server/auth-actions";
import { sendMessage } from "@/server/contact-actions";
import type { FormState } from "@/lib/types";

const initial: FormState = { error: "" };

function Alert({ error }: { error: string }) {
  if (!error) return null;
  return (
    <p className="note-bad" role="alert">
      {error}
    </p>
  );
}

export function LoginForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState(login, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      <input type="hidden" name="next" value={next} />
      <label>
        Email
        <input name="email" type="email" autoComplete="username" required />
      </label>
      <label>
        Password
        <input name="password" type="password" autoComplete="current-password" required minLength={8} />
      </label>
      <button className="btn btn-lime" type="submit" disabled={pending}>
        {pending ? "Checking…" : "Sign in"}
      </button>
    </form>
  );
}

export function RegisterForm() {
  const [state, action, pending] = useActionState(register, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      <label>
        Name
        <input name="name" required minLength={2} maxLength={80} />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Password
        <input name="password" type="password" autoComplete="new-password" required minLength={8} maxLength={72} />
      </label>
      <button className="btn btn-lime" type="submit" disabled={pending}>
        {pending ? "Opening…" : "Open an effort log"}
      </button>
    </form>
  );
}

export function ContactForm({ name, email }: { name: string; email: string }) {
  const [state, action, pending] = useActionState(sendMessage, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      <label>
        Name
        <input name="name" defaultValue={name} required />
      </label>
      <label>
        Email
        <input name="email" type="email" defaultValue={email} required />
      </label>
      <label>
        Subject
        <input name="subject" required minLength={3} maxLength={140} />
      </label>
      <label>
        Message
        <textarea name="message" required minLength={10} maxLength={4000} />
      </label>
      <button className="btn btn-lime" type="submit" disabled={pending}>
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}

export function ProfileForm({
  name,
  phone,
  address,
  notifyOnNote,
}: {
  name: string;
  phone: string;
  address: string;
  notifyOnNote: boolean;
}) {
  const [state, action, pending] = useActionState(updateProfile, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      <label>
        Name
        <input name="name" defaultValue={name} required minLength={2} />
      </label>
      <label>
        Phone
        <input name="phone" defaultValue={phone} />
      </label>
      <label>
        Address
        <input name="address" defaultValue={address} />
      </label>
      <label className="check">
        <input type="checkbox" name="notifyOnNote" defaultChecked={notifyOnNote} />
        Tell me when an effort note is filed
      </label>
      <button className="btn btn-lime" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save profile"}
      </button>
    </form>
  );
}

export function PasswordForm() {
  const [state, action, pending] = useActionState(changePassword, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      <label>
        Current password
        <input name="current" type="password" autoComplete="current-password" required />
      </label>
      <label>
        New password
        <input name="next" type="password" autoComplete="new-password" required minLength={8} maxLength={72} />
      </label>
      <button className="btn btn-lime" type="submit" disabled={pending}>
        {pending ? "Updating…" : "Change password"}
      </button>
    </form>
  );
}

export function UserForm({
  user,
  roles,
  lockAdminRole,
}: {
  user?: {
    id: string;
    name: string;
    email: string;
    phone: string;
    address: string;
    roleId: string;
    active: boolean;
    notifyOnNote: boolean;
  };
  roles: Array<{ id: string; name: string }>;
  lockAdminRole: boolean;
}) {
  const [state, action, pending] = useActionState(saveUser, initial);
  const choices = lockAdminRole ? roles.filter((role) => role.name !== "ADMIN") : roles;
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      {user ? <input type="hidden" name="id" value={user.id} /> : null}
      <label>
        Name
        <input name="name" defaultValue={user?.name || ""} required minLength={2} />
      </label>
      <label>
        Email
        <input name="email" type="email" defaultValue={user?.email || ""} required />
      </label>
      <label>
        Phone
        <input name="phone" defaultValue={user?.phone || ""} />
      </label>
      <label>
        Address
        <input name="address" defaultValue={user?.address || ""} />
      </label>
      <label>
        Role
        <select name="roleId" defaultValue={user?.roleId || choices[0]?.id} required>
          {choices.map((role) => (
            <option key={role.id} value={role.id}>
              {role.name}
            </option>
          ))}
        </select>
      </label>
      <label className="check">
        <input type="checkbox" name="active" defaultChecked={user?.active ?? true} />
        Account can sign in
      </label>
      <label className="check">
        <input type="checkbox" name="notifyOnNote" defaultChecked={user?.notifyOnNote ?? true} />
        Notify when an effort note is filed
      </label>
      <label>
        {user ? "Replacement password (optional)" : "Password"}
        <input name="password" type="password" autoComplete="new-password" minLength={user ? undefined : 8} maxLength={72} required={!user} />
      </label>
      <button className="btn btn-lime" type="submit" disabled={pending}>
        {pending ? "Saving…" : user ? "Update account" : "Create account"}
      </button>
    </form>
  );
}

export function PostForm({
  post,
}: {
  post?: { id: string; title: string; slug: string; excerpt: string; content: string; authorName: string; published: boolean };
}) {
  const [state, action, pending] = useActionState(savePost, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      {post ? <input type="hidden" name="id" value={post.id} /> : null}
      <label>
        Title
        <input name="title" defaultValue={post?.title || ""} required />
      </label>
      <label>
        Slug
        <input name="slug" defaultValue={post?.slug || ""} placeholder="left blank to build from the title" />
      </label>
      <label>
        Excerpt
        <textarea name="excerpt" defaultValue={post?.excerpt || ""} required />
      </label>
      <label>
        Body
        <textarea name="content" defaultValue={post?.content || ""} required style={{ minHeight: "16rem" }} />
      </label>
      <label>
        Author
        <input name="authorName" defaultValue={post?.authorName || ""} />
      </label>
      <label className="check">
        <input type="checkbox" name="published" defaultChecked={post?.published ?? false} />
        Published
      </label>
      <button className="btn btn-lime" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save post"}
      </button>
    </form>
  );
}
