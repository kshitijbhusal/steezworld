"use server";

import { revalidatePath } from "next/cache";
import type { PrismaClient } from "@prisma/client";
import { isAdmin } from "@/lib/auth";
import { uploadImage } from "@/lib/blob";
import { getDb } from "@/lib/db";
import { seedDatabase } from "@/lib/seed-db";

export type ActionResult = { ok: boolean; message: string; at?: number };

type Guarded = { db: PrismaClient; error?: undefined } | { db?: undefined; error: ActionResult };

async function guard(): Promise<Guarded> {
  if (!(await isAdmin())) return { error: { ok: false, message: "Session expired. Sign in again.", at: Date.now() } };
  const db = getDb();
  if (!db) return { error: { ok: false, message: "DATABASE_URL is not set, so changes can't be saved.", at: Date.now() } };
  return { db };
}

const str = (fd: FormData, key: string) => String(fd.get(key) ?? "").trim();
const num = (fd: FormData, key: string) => Number.parseInt(str(fd, key) || "0", 10) || 0;
const bool = (fd: FormData, key: string) => fd.get(key) === "on" || fd.get(key) === "true";
const list = (fd: FormData, key: string) =>
  str(fd, key)
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);

function done(message: string): ActionResult {
  revalidatePath("/", "layout");
  return { ok: true, message, at: Date.now() };
}

function fail(error: unknown): ActionResult {
  const message = error instanceof Error ? error.message : "Something went wrong.";
  if (message.includes("Unique constraint")) return { ok: false, message: "That slug is already taken.", at: Date.now() };
  console.error("[admin]", error);
  return { ok: false, message, at: Date.now() };
}

/* ---------------- seed ---------------- */

export async function loadSeed(_prev: ActionResult | null, _fd: FormData): Promise<ActionResult> {
  void _prev;
  void _fd;
  const g = await guard();
  if (g.error) return g.error;
  try {
    await seedDatabase(g.db);
    return done("Seed content loaded.");
  } catch (e) {
    return fail(e);
  }
}

/* ---------------- profile ---------------- */

export async function saveProfile(_prev: ActionResult | null, fd: FormData): Promise<ActionResult> {
  const g = await guard();
  if (g.error) return g.error;
  try {
    const uploaded = await uploadImage(fd.get("avatarFile"), "avatar");
    const birthday = str(fd, "birthday");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(birthday)) return { ok: false, message: "Birthday must be YYYY-MM-DD.", at: Date.now() };
    const data = {
      name: str(fd, "name"),
      nickname: str(fd, "nickname"),
      tagline: str(fd, "tagline"),
      location: str(fd, "location"),
      birthday,
      avatarUrl: uploaded ?? str(fd, "avatarUrl"),
      tldr: str(fd, "tldr"),
      about: str(fd, "about"),
      buildsAt: list(fd, "buildsAt"),
      email: str(fd, "email"),
      github: str(fd, "github"),
      x: str(fd, "x"),
    };
    await g.db.profile.upsert({ where: { id: "main" }, update: data, create: { id: "main", ...data } });
    return done("Profile saved.");
  } catch (e) {
    return fail(e);
  }
}

/* ---------------- projects ---------------- */

export async function saveProject(_prev: ActionResult | null, fd: FormData): Promise<ActionResult> {
  const g = await guard();
  if (g.error) return g.error;
  try {
    const id = str(fd, "id");
    const title = str(fd, "title");
    if (!title) return { ok: false, message: "Title is required.", at: Date.now() };
    const uploaded = await uploadImage(fd.get("imageFile"), "projects");
    const data = {
      slug: slugify(str(fd, "slug") || title),
      title,
      summary: str(fd, "summary"),
      description: str(fd, "description"),
      url: str(fd, "url"),
      repoUrl: str(fd, "repoUrl"),
      status: str(fd, "status") || "building",
      tags: list(fd, "tags"),
      imageUrl: uploaded ?? str(fd, "imageUrl"),
      featured: bool(fd, "featured"),
      order: num(fd, "order"),
    };
    if (id) await g.db.project.update({ where: { id }, data });
    else await g.db.project.create({ data });
    return done(id ? "Project saved." : "Project added.");
  } catch (e) {
    return fail(e);
  }
}

export async function deleteProject(_prev: ActionResult | null, fd: FormData): Promise<ActionResult> {
  const g = await guard();
  if (g.error) return g.error;
  try {
    await g.db.project.delete({ where: { id: str(fd, "id") } });
    return done("Project deleted.");
  } catch (e) {
    return fail(e);
  }
}

/* ---------------- experience ---------------- */

export async function saveExperience(_prev: ActionResult | null, fd: FormData): Promise<ActionResult> {
  const g = await guard();
  if (g.error) return g.error;
  try {
    const id = str(fd, "id");
    const data = {
      kind: str(fd, "kind") || "work",
      org: str(fd, "org"),
      role: str(fd, "role"),
      period: str(fd, "period"),
      description: str(fd, "description"),
      url: str(fd, "url"),
      order: num(fd, "order"),
    };
    if (!data.org) return { ok: false, message: "Organisation is required.", at: Date.now() };
    if (id) await g.db.experience.update({ where: { id }, data });
    else await g.db.experience.create({ data });
    return done(id ? "Saved." : "Added.");
  } catch (e) {
    return fail(e);
  }
}

export async function deleteExperience(_prev: ActionResult | null, fd: FormData): Promise<ActionResult> {
  const g = await guard();
  if (g.error) return g.error;
  try {
    await g.db.experience.delete({ where: { id: str(fd, "id") } });
    return done("Deleted.");
  } catch (e) {
    return fail(e);
  }
}

/* ---------------- skills ---------------- */

export async function saveSkill(_prev: ActionResult | null, fd: FormData): Promise<ActionResult> {
  const g = await guard();
  if (g.error) return g.error;
  try {
    const id = str(fd, "id");
    const data = { name: str(fd, "name"), category: str(fd, "category"), order: num(fd, "order") };
    if (!data.name) return { ok: false, message: "Name is required.", at: Date.now() };
    if (id) await g.db.skill.update({ where: { id }, data });
    else await g.db.skill.create({ data });
    return done(id ? "Saved." : "Added.");
  } catch (e) {
    return fail(e);
  }
}

export async function deleteSkill(_prev: ActionResult | null, fd: FormData): Promise<ActionResult> {
  const g = await guard();
  if (g.error) return g.error;
  try {
    await g.db.skill.delete({ where: { id: str(fd, "id") } });
    return done("Deleted.");
  } catch (e) {
    return fail(e);
  }
}

/* ---------------- likes ---------------- */

export async function saveLike(_prev: ActionResult | null, fd: FormData): Promise<ActionResult> {
  const g = await guard();
  if (g.error) return g.error;
  try {
    const id = str(fd, "id");
    const data = { label: str(fd, "label"), emoji: str(fd, "emoji"), note: str(fd, "note"), order: num(fd, "order") };
    if (!data.label) return { ok: false, message: "Label is required.", at: Date.now() };
    if (id) await g.db.like.update({ where: { id }, data });
    else await g.db.like.create({ data });
    return done(id ? "Saved." : "Added.");
  } catch (e) {
    return fail(e);
  }
}

export async function deleteLike(_prev: ActionResult | null, fd: FormData): Promise<ActionResult> {
  const g = await guard();
  if (g.error) return g.error;
  try {
    await g.db.like.delete({ where: { id: str(fd, "id") } });
    return done("Deleted.");
  } catch (e) {
    return fail(e);
  }
}

/* ---------------- posts ---------------- */

export async function savePost(_prev: ActionResult | null, fd: FormData): Promise<ActionResult> {
  const g = await guard();
  if (g.error) return g.error;
  try {
    const id = str(fd, "id");
    const title = str(fd, "title");
    if (!title) return { ok: false, message: "Title is required.", at: Date.now() };
    const published = bool(fd, "published");
    const existing = id ? await g.db.post.findUnique({ where: { id } }) : null;
    const dateInput = str(fd, "publishedAt");
    const publishedAt = dateInput
      ? new Date(`${dateInput}T00:00:00.000Z`)
      : published
        ? (existing?.publishedAt ?? new Date())
        : (existing?.publishedAt ?? null);
    const uploaded = await uploadImage(fd.get("coverFile"), "posts");
    const data = {
      slug: slugify(str(fd, "slug") || title),
      title,
      summary: str(fd, "summary"),
      content: str(fd, "content"),
      coverUrl: uploaded ?? str(fd, "coverUrl"),
      tags: list(fd, "tags"),
      published,
      publishedAt,
    };
    if (id) await g.db.post.update({ where: { id }, data });
    else await g.db.post.create({ data });
    return done(id ? "Post saved." : "Post created.");
  } catch (e) {
    return fail(e);
  }
}

export async function deletePost(_prev: ActionResult | null, fd: FormData): Promise<ActionResult> {
  const g = await guard();
  if (g.error) return g.error;
  try {
    await g.db.post.delete({ where: { id: str(fd, "id") } });
    return done("Post deleted.");
  } catch (e) {
    return fail(e);
  }
}
