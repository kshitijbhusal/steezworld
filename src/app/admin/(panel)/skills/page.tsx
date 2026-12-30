import { AdminForm, DeleteButton } from "@/components/admin/admin-form";
import { Field } from "@/components/admin/fields";
import { getAdminData, hasDatabase } from "@/lib/admin-data";
import { deleteSkill, saveSkill } from "../../actions";

export default async function AdminSkillsPage() {
  const { skills, source } = await getAdminData();
  const readOnly = !hasDatabase || source !== "db";
  return (
    <div className="space-y-3">
      <p className="text-sm text-muted-foreground">The first 10 (by order) show on the home page; the rest sit behind &quot;show more&quot;.</p>
      {skills.map((s) => (
        <div key={s.id} className="rounded-xl border border-border/70 p-3">
          <AdminForm action={saveSkill} disabled={readOnly} extra={<DeleteButton action={deleteSkill} id={s.id} disabled={readOnly} />}>
            <input type="hidden" name="id" value={s.id} />
            <div className="grid gap-3 sm:grid-cols-3">
              <Field label="Name" name="name" defaultValue={s.name} required />
              <Field label="Category" name="category" defaultValue={s.category} />
              <Field label="Order" name="order" type="number" defaultValue={s.order} />
            </div>
          </AdminForm>
        </div>
      ))}
      <div className="rounded-xl border border-dashed border-border p-3">
        <AdminForm action={saveSkill} disabled={readOnly} submitLabel="Add skill" resetOnSuccess>
          <input type="hidden" name="id" value="" />
          <div className="grid gap-3 sm:grid-cols-3">
            <Field label="Name" name="name" required />
            <Field label="Category" name="category" />
            <Field label="Order" name="order" type="number" defaultValue={skills.length} />
          </div>
        </AdminForm>
      </div>
    </div>
  );
}
