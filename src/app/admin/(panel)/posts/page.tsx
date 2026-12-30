import { AdminForm, DeleteButton } from "@/components/admin/admin-form";
import { CheckField, Field, FileField } from "@/components/admin/fields";
import { getAdminData, hasDatabase } from "@/lib/admin-data";
import type { Post } from "@/lib/types";
import { deletePost, savePost } from "../../actions";

function PostFields({ p }: { p?: Post }) {
  return (
    <>
      <input type="hidden" name="id" value={p?.id ?? ""} />
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Title" name="title" defaultValue={p?.title} required />
        <Field label="Slug" name="slug" defaultValue={p?.slug} hint="blank = from title" />
      </div>
      <Field label="Summary" name="summary" defaultValue={p?.summary} textarea rows={2} />
      <Field label="Content (markdown)" name="content" defaultValue={p?.content} textarea rows={14} mono />
      <div className="grid gap-3 sm:grid-cols-3">
        <Field label="Tags (comma separated)" name="tags" defaultValue={p?.tags.join(", ")} />
        <Field label="Publish date" name="publishedAt" type="date" defaultValue={p?.publishedAt ? p.publishedAt.toISOString().slice(0, 10) : ""} hint="blank = today when published" />
        <Field label="Cover URL" name="coverUrl" defaultValue={p?.coverUrl} />
      </div>
      <FileField label="…or upload a cover" name="coverFile" />
      <CheckField label="Published" name="published" defaultChecked={p?.published ?? false} />
    </>
  );
}

export default async function AdminPostsPage() {
  const { posts, source } = await getAdminData();
  const readOnly = !hasDatabase || source !== "db";
  return (
    <div className="space-y-6">
      {posts.map((p) => (
        <details key={p.id} className="rounded-xl border border-border/70 p-4">
          <summary className="cursor-pointer list-none font-medium">
            {p.title}{" "}
            <span className="ml-2 text-xs text-muted-foreground">
              /{p.slug} · {p.published ? "published" : "draft"}
            </span>
          </summary>
          <div className="mt-4">
            <AdminForm action={savePost} disabled={readOnly} extra={<DeleteButton action={deletePost} id={p.id} disabled={readOnly} />}>
              <PostFields p={p} />
            </AdminForm>
          </div>
        </details>
      ))}
      <div className="rounded-xl border border-dashed border-border p-4">
        <h2 className="mb-3 font-medium">New post</h2>
        <AdminForm action={savePost} disabled={readOnly} submitLabel="Create post" resetOnSuccess>
          <PostFields />
        </AdminForm>
      </div>
    </div>
  );
}
