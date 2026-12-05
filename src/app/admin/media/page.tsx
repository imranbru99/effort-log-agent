import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { deleteMedia, saveMedia } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Media" };

export default async function MediaPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("content.write");
  const query = await searchParams;
  const assets = await prisma.mediaAsset.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <>
      <h1>Media register</h1>
      <Flash saved={one(query.saved)} error={one(query.error)} savedMessage="Media register updated." />
      <p className="muted">Paths start with a slash and point at files in the public folder, such as /mark.svg.</p>
      {assets.map((asset) => (
        <form key={asset.id} action={saveMedia} className="fields panel" style={{ marginBottom: "0.8rem" }}>
          <input type="hidden" name="id" value={asset.id} />
          <label>
            Name
            <input name="name" defaultValue={asset.name} required />
          </label>
          <label>
            Path
            <input name="path" defaultValue={asset.path} required />
          </label>
          <label>
            MIME
            <input name="mime" defaultValue={asset.mime} />
          </label>
          <label>
            Note
            <input name="note" defaultValue={asset.note} />
          </label>
          <button className="btn btn-lime" type="submit">
            Save media
          </button>
        </form>
      ))}
      {assets.map((asset) => (
        <form key={`${asset.id}-delete`} action={deleteMedia}>
          <input type="hidden" name="id" value={asset.id} />
          <button className="btn btn-ghost" type="submit">
            Remove {asset.name}
          </button>
        </form>
      ))}
      <h2>New file</h2>
      <form action={saveMedia} className="fields">
        <label>
          Name
          <input name="name" required />
        </label>
        <label>
          Path
          <input name="path" placeholder="/mark.svg" required />
        </label>
        <label>
          MIME
          <input name="mime" defaultValue="image/svg+xml" />
        </label>
        <label>
          Note
          <input name="note" />
        </label>
        <button className="btn btn-lime" type="submit">
          Add media
        </button>
      </form>
    </>
  );
}
