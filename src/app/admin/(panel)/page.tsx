import { AdminForm } from "@/components/admin/admin-form";
import { Field, FileField } from "@/components/admin/fields";
import { getAdminData, hasDatabase } from "@/lib/admin-data";
import { saveProfile } from "../actions";

export default async function AdminProfilePage() {
  const { profile, source } = await getAdminData();
  const readOnly = !hasDatabase || source !== "db";
  return (
    <AdminForm action={saveProfile} disabled={readOnly} submitLabel="Save profile">
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Name (hero: Hi, I'm …)" name="name" defaultValue={profile.name} required />
        <Field label="Nickname" name="nickname" defaultValue={profile.nickname} />
        <Field label="Location" name="location" defaultValue={profile.location} />
        <Field label="Birthday (YYYY-MM-DD, used for age)" name="birthday" defaultValue={profile.birthday} />
      </div>
      <Field label="Tagline" name="tagline" defaultValue={profile.tagline} />
      <Field label="TL;DR" name="tldr" defaultValue={profile.tldr} textarea rows={2} />
      <Field label="About (markdown)" name="about" defaultValue={profile.about} textarea rows={6} mono />
      <Field label="I build at (comma separated)" name="buildsAt" defaultValue={profile.buildsAt.join(", ")} />
      <div className="grid gap-3 sm:grid-cols-3">
        <Field label="Email" name="email" defaultValue={profile.email} type="email" />
        <Field label="GitHub URL" name="github" defaultValue={profile.github} />
        <Field label="X URL" name="x" defaultValue={profile.x} placeholder="https://x.com/yourhandle" hint="TODO: add your personal X" />
      </div>
      <div className="grid items-end gap-3 sm:grid-cols-2">
        <Field label="Avatar URL" name="avatarUrl" defaultValue={profile.avatarUrl} />
        <FileField label="…or upload a new avatar" name="avatarFile" hint="PNG/JPG/WEBP, under 4 MB" />
      </div>
    </AdminForm>
  );
}
