import Link from "next/link";
import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatDay, one } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Journal desk" };

export default async function AdminBlogPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("blog.write");
  const query = await searchParams;
  const posts = await prisma.blogPost.findMany({ orderBy: { updatedAt: "desc" } });
  return (
    <>
      <div className="row-actions" style={{ justifyContent: "space-between" }}>
        <h1>Journal</h1>
        <Link className="btn btn-lime" href="/admin/blog/new">
          New post
        </Link>
      </div>
      <Flash saved={one(query.saved)} savedMessage="Journal updated." />
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <Link href={`/admin/blog/${post.id}`}>{post.title}</Link>
            <span className="muted">
              {" "}
              · {post.published ? "Published" : "Draft"} · {formatDay(post.updatedAt)}
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}
