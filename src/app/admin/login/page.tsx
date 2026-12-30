import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { adminConfigured, isAdmin, MIN_PASSWORD_LENGTH } from "@/lib/auth";
import { LoginForm } from "./login-form";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");
  const configured = adminConfigured();
  return (
    <div className="mx-auto max-w-sm px-6 pt-24">
      <h1 className="font-heading text-3xl">steezworld admin</h1>
      <p className="mt-1 mb-6 text-sm text-muted-foreground">Only steez gets past this pond.</p>
      {!configured && (
        <p className="mb-4 rounded-lg border border-sun/40 bg-sun/10 p-3 text-sm">
          Set <code>ADMIN_PASSWORD</code> (at least {MIN_PASSWORD_LENGTH} characters) and{" "}
          <code>ADMIN_SESSION_SECRET</code> in your environment to enable admin.
        </p>
      )}
      <LoginForm disabled={!configured} />
    </div>
  );
}
