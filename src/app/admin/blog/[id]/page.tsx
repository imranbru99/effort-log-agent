import { notFound } from "next/navigation";
import { Flash } from "@/components/bits";
import { PostForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { deletePost } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

type Props = { params: Promise<{ id: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

export const metadata = { title: "Edit post" };

export default async function EditPostPage({ params, searchParams }: Props) {
  await requirePermission("blog.write");
  const { id } = await params;
  const query = await searchParams;
  const post = await prisma.blogPost.findUnique({ where: { id } });
  if (!post) notFound();
  return (
    <>
      <h1>Edit post</h1>
      <Flash saved={one(query.saved)} error={one(query.error)} savedMessage="Post saved." />
      <PostForm post={post} />
      <form action={deletePost} className="fields" style={{ marginTop: "1rem" }}>
        <input type="hidden" name="id" value={post.id} />
        <label className="check">
          <input type="checkbox" name="confirm" />
          Delete this post
        </label>
        <button className="btn btn-ghost" type="submit">
          Delete post
        </button>
      </form>
    </>
  );
}
