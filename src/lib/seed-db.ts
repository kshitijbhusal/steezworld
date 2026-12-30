// Shared by prisma/seed.ts (CLI) and the admin "load seed content" action.
// Keep this free of `server-only` so it runs under tsx.
import type { PrismaClient } from "@prisma/client";
import { seed } from "../../content/seed";

/** Inserts seed content. Existing rows with the same id/slug are left untouched. */
export async function seedDatabase(db: PrismaClient) {
  const { profile, projects, experience, skills, likes, posts } = seed;

  await db.profile.upsert({ where: { id: "main" }, update: {}, create: { id: "main", ...profile } });

  for (const p of projects) {
    await db.project.upsert({ where: { slug: p.slug }, update: {}, create: p });
  }
  for (const e of experience) {
    await db.experience.upsert({ where: { id: e.id }, update: {}, create: e });
  }
  for (const s of skills) {
    await db.skill.upsert({ where: { id: s.id }, update: {}, create: s });
  }
  for (const l of likes) {
    await db.like.upsert({ where: { id: l.id }, update: {}, create: l });
  }
  for (const p of posts) {
    await db.post.upsert({ where: { slug: p.slug }, update: {}, create: p });
  }
}
