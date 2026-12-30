import "server-only";
import { cache } from "react";
import { seed } from "../../content/seed";
import { getDb, hasDatabase } from "./db";

/** Admin reads raw rows (incl. drafts). Without a DB it shows seed content read-only. */
export const getAdminData = cache(async () => {
  const db = getDb();
  if (!db) return { ...seed, posts: seed.posts, source: "seed" as const, empty: false, error: null as string | null };
  try {
    const [profile, projects, experience, skills, likes, posts] = await Promise.all([
      db.profile.findUnique({ where: { id: "main" } }),
      db.project.findMany({ orderBy: [{ order: "asc" }, { createdAt: "asc" }] }),
      db.experience.findMany({ orderBy: [{ order: "asc" }, { createdAt: "asc" }] }),
      db.skill.findMany({ orderBy: { order: "asc" } }),
      db.like.findMany({ orderBy: { order: "asc" } }),
      db.post.findMany({ orderBy: { createdAt: "desc" } }),
    ]);
    const empty = !profile && projects.length === 0 && posts.length === 0;
    return {
      profile: profile ?? seed.profile,
      projects,
      experience,
      skills,
      likes,
      posts,
      source: "db" as const,
      empty,
      error: null as string | null,
    };
  } catch (e) {
    return { ...seed, source: "seed" as const, empty: false, error: e instanceof Error ? e.message : "Database error" };
  }
});

export { hasDatabase };
