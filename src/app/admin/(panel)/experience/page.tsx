import { AdminForm, DeleteButton } from "@/components/admin/admin-form";
import { Field, SelectField } from "@/components/admin/fields";
import { getAdminData, hasDatabase } from "@/lib/admin-data";
import type { Experience } from "@/lib/types";
import { deleteExperience, saveExperience } from "../../actions";

function ExperienceFields({ e }: { e?: Experience }) {
  return (
    <>
      <input type="hidden" name="id" value={e?.id ?? ""} />
      <div className="grid gap-3 sm:grid-cols-3">
        <Field label="Organisation" name="org" defaultValue={e?.org} required />
        <Field label="Role" name="role" defaultValue={e?.role} />
        <SelectField label="Kind" name="kind" defaultValue={e?.kind ?? "work"} options={["work", "community", "education"]} />
        <Field label="Period" name="period" defaultValue={e?.period} placeholder="2026 - now" />
        <Field label="URL" name="url" defaultValue={e?.url} />
        <Field label="Order" name="order" type="number" defaultValue={e?.order ?? 0} />
      </div>
      <Field label="Description" name="description" defaultValue={e?.description} textarea rows={2} />
    </>
  );
}

export default async function AdminExperiencePage() {
  const { experience, source } = await getAdminData();
  const readOnly = !hasDatabase || source !== "db";
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">Work, community and education entries. Education shows in its own section.</p>
      {experience.map((e) => (
        <div key={e.id} className="rounded-xl border border-border/70 p-4">
          <AdminForm action={saveExperience} disabled={readOnly} extra={<DeleteButton action={deleteExperience} id={e.id} disabled={readOnly} />}>
            <ExperienceFields e={e} />
          </AdminForm>
        </div>
      ))}
      <div className="rounded-xl border border-dashed border-border p-4">
        <h2 className="mb-3 font-medium">Add entry</h2>
        <AdminForm action={saveExperience} disabled={readOnly} submitLabel="Add" resetOnSuccess>
          <ExperienceFields />
        </AdminForm>
      </div>
    </div>
  );
}
