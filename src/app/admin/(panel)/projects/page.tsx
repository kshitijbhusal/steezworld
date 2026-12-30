import { AdminForm, DeleteButton } from "@/components/admin/admin-form";
import { CheckField, Field, FileField, SelectField } from "@/components/admin/fields";
import { getAdminData, hasDatabase } from "@/lib/admin-data";
import type { Project } from "@/lib/types";
import { deleteProject, saveProject } from "../../actions";

const STATUSES = ["live", "building", "paused", "archived"];

function ProjectFields({ p }: { p?: Project }) {
  return (
    <>
      <input type="hidden" name="id" value={p?.id ?? ""} />
      <div className="grid gap-3 sm:grid-cols-3">
        <Field label="Title" name="title" defaultValue={p?.title} required />
        <Field label="Slug" name="slug" defaultValue={p?.slug} hint="blank = from title" />
        <SelectField label="Status" name="status" defaultValue={p?.status ?? "building"} options={STATUSES} />
      </div>
      <Field label="Summary (card text)" name="summary" defaultValue={p?.summary} textarea rows={2} />
      <Field label="Description (markdown, project page)" name="description" defaultValue={p?.description} textarea rows={5} mono />
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Live URL" name="url" defaultValue={p?.url} />
        <Field label="Repo URL" name="repoUrl" defaultValue={p?.repoUrl} />
        <Field label="Tags (comma separated)" name="tags" defaultValue={p?.tags.join(", ")} />
        <Field label="Order" name="order" type="number" defaultValue={p?.order ?? 0} />
        <Field label="Image URL" name="imageUrl" defaultValue={p?.imageUrl} />
        <FileField label="…or upload an image" name="imageFile" />
      </div>
      <CheckField label="Featured on home" name="featured" defaultChecked={p?.featured ?? true} />
    </>
  );
}

export default async function AdminProjectsPage() {
  const { projects, source } = await getAdminData();
  const readOnly = !hasDatabase || source !== "db";
  return (
    <div className="space-y-6">
      {projects.map((p) => (
        <details key={p.id} className="group rounded-xl border border-border/70 p-4">
          <summary className="cursor-pointer list-none font-medium">
            {p.title} <span className="ml-2 text-xs text-muted-foreground">/{p.slug} · {p.status}</span>
          </summary>
          <div className="mt-4">
            <AdminForm action={saveProject} disabled={readOnly} extra={<DeleteButton action={deleteProject} id={p.id} disabled={readOnly} />}>
              <ProjectFields p={p} />
            </AdminForm>
          </div>
        </details>
      ))}
      <div className="rounded-xl border border-dashed border-border p-4">
        <h2 className="mb-3 font-medium">New project</h2>
        <AdminForm action={saveProject} disabled={readOnly} submitLabel="Add project" resetOnSuccess>
          <ProjectFields />
        </AdminForm>
      </div>
    </div>
  );
}
