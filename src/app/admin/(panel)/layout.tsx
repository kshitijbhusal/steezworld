import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { hasBlob } from "@/lib/blob";
import { getAdminData, hasDatabase } from "@/lib/admin-data";
import { AdminForm } from "@/components/admin/admin-form";
import { Button } from "@/components/ui/button";
import { loadSeed } from "../actions";
import { logout } from "../login/actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

const tabs = [
  { href: "/admin", label: "Profile" },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/experience", label: "Experience" },
  { href: "/admin/skills", label: "Skills" },
  { href: "/admin/likes", label: "Likes" },
  { href: "/admin/posts", label: "Posts" },
];

export default async function AdminLayout({ children }: LayoutProps<"/admin">) {
  await requireAdmin();
  const data = await getAdminData();

  return (
    <div className="mx-auto max-w-3xl px-6 pt-12">
      <div className="flex items-center justify-between">
        <h1 className="font-heading text-3xl">Admin</h1>
        <div className="flex items-center gap-2">
          <Link href="/" className="text-sm text-muted-foreground hover:text-foreground">view site</Link>
          <form action={logout}>
            <Button type="submit" size="sm" variant="outline">Sign out</Button>
          </form>
        </div>
      </div>

      {!hasDatabase && (
        <div className="mt-4 rounded-xl border border-sun/50 bg-sun/10 p-4 text-sm">
          <strong>Read-only mode.</strong> <code>DATABASE_URL</code> is not set, so the site is showing{" "}
          <code>content/seed.ts</code> and nothing here can be saved. Add a Neon Postgres URL in Vercel, run{" "}
          <code>npx prisma migrate deploy</code> and <code>npm run db:seed</code>, then redeploy.
        </div>
      )}
      {hasDatabase && data.error && (
        <div className="mt-4 rounded-xl border border-destructive/50 bg-destructive/10 p-4 text-sm">
          <strong>Can&apos;t reach the database.</strong> {data.error}. Did you run <code>npx prisma migrate deploy</code>?
        </div>
      )}
      {hasDatabase && !data.error && data.empty && (
        <div className="mt-4 rounded-xl border border-water/50 bg-water/10 p-4 text-sm">
          <p className="mb-3">The database is empty, so the site still shows seed content. Load it into the database to start editing.</p>
          <AdminForm action={loadSeed} submitLabel="Load seed content">
            <span />
          </AdminForm>
        </div>
      )}
      {!hasBlob && (
        <p className="mt-3 text-xs text-muted-foreground">
          Image uploads are off until <code>BLOB_READ_WRITE_TOKEN</code> is set. You can still paste image URLs.
        </p>
      )}

      <nav className="mt-6 flex flex-wrap gap-1 border-b border-border/70 pb-2">
        {tabs.map((t) => (
          <Link key={t.href} href={t.href} className="rounded-full px-3 py-1 text-sm text-muted-foreground hover:bg-accent hover:text-foreground">
            {t.label}
          </Link>
        ))}
      </nav>
      <div className="py-6">{children}</div>
    </div>
  );
}
