import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatDay } from "@/lib/format";

export const metadata = { title: "Journal" };

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({ where: { published: true }, orderBy: { publishedAt: "desc" } });
  return (
    <article className="wrap" style={{ padding: "2rem 0 3rem" }}>
      <PageIntro kicker="Journal" title="Notes from the studio" lede="Short essays about keeping a score you choose. They are not workout prescriptions." />
      <div className="card-grid">
        {posts.map((post) => (
          <article key={post.id} className="card">
            <p className="kicker">{formatDay(post.publishedAt)}</p>
            <h2>
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </h2>
            <p>{post.excerpt}</p>
            <p className="muted">{post.authorName}</p>
          </article>
        ))}
      </div>
    </article>
  );
}
