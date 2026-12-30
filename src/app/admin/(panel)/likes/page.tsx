import { AdminForm, DeleteButton } from "@/components/admin/admin-form";
import { Field } from "@/components/admin/fields";
import { getAdminData, hasDatabase } from "@/lib/admin-data";
import { deleteLike, saveLike } from "../../actions";

export default async function AdminLikesPage() {
  const { likes, source } = await getAdminData();
  const readOnly = !hasDatabase || source !== "db";
  return (
    <div className="space-y-3">
      {likes.map((l) => (
        <div key={l.id} className="rounded-xl border border-border/70 p-3">
          <AdminForm action={saveLike} disabled={readOnly} extra={<DeleteButton action={deleteLike} id={l.id} disabled={readOnly} />}>
            <input type="hidden" name="id" value={l.id} />
            <div className="grid gap-3 sm:grid-cols-4">
              <Field label="Emoji" name="emoji" defaultValue={l.emoji} />
              <Field label="Label" name="label" defaultValue={l.label} required />
              <Field label="Tooltip note" name="note" defaultValue={l.note} />
              <Field label="Order" name="order" type="number" defaultValue={l.order} />
            </div>
          </AdminForm>
        </div>
      ))}
      <div className="rounded-xl border border-dashed border-border p-3">
        <AdminForm action={saveLike} disabled={readOnly} submitLabel="Add" resetOnSuccess>
          <input type="hidden" name="id" value="" />
          <div className="grid gap-3 sm:grid-cols-4">
            <Field label="Emoji" name="emoji" />
            <Field label="Label" name="label" required />
            <Field label="Tooltip note" name="note" />
            <Field label="Order" name="order" type="number" defaultValue={likes.length} />
          </div>
        </AdminForm>
      </div>
    </div>
  );
}
