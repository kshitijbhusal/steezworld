"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  adminConfigured,
  clearSessionCookie,
  passwordMatches,
  setSessionCookie,
} from "@/lib/auth";
import { checkRateLimit, resetRateLimit } from "@/lib/rate-limit";

export type LoginState = { error?: string };

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  if (!adminConfigured()) {
    return { error: "Admin is not configured. Set ADMIN_PASSWORD (16+ chars) and ADMIN_SESSION_SECRET." };
  }
  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || h.get("x-real-ip") || "unknown";
  const key = `login:${ip}`;
  const limit = checkRateLimit(key);
  if (!limit.ok) {
    return { error: `Too many attempts. Try again in ${Math.ceil(limit.retryAfterSeconds / 60)} min.` };
  }

  const password = String(formData.get("password") ?? "");
  // Small fixed delay to blunt online guessing.
  await new Promise((r) => setTimeout(r, 400));
  if (!passwordMatches(password)) {
    return { error: "That's not it." };
  }

  resetRateLimit(key);
  await setSessionCookie();
  redirect("/admin");
}

export async function logout() {
  await clearSessionCookie();
  redirect("/admin/login");
}
