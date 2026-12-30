import "server-only";
import { cache } from "react";
import { seed } from "../../content/seed";
import { getDb } from "./db";
import type { Experience, Like, Post, Profile, Project, SiteContent, Skill } from "./types";

/**
 * All public reads go through here. With DATABASE_URL set, content comes from Postgres;
 * without it (or if the DB is empty / unreachable) the site falls back to content/seed.ts.
 */
async function fromDb<T>(label: string, read: () => Promise<T | null>, fallback: T): Promise<T> {
  try {
    const value = await read();
    return value ?? fallback;
  } catch (error) {
    console.error(`[content] ${label}: falling back to seed`, error);
    return fallback;
  }
}

export const getProfile = cache(async (): Promise<Profile> => {
  const db = getDb();
  if (!db) return seed.profile;
  return fromDb("profile", () => db.profile.findUnique({ where: { id: "main" } }), seed.profile);
});

export const getProjects = cache(async (): Promise<Project[]> => {
  const db = getDb();
  if (!db) return seed.projects;
  return fromDb(
    "projects",
    async () => {
      const rows = await db.project.findMany({ orderBy: [{ order: "asc" }, { createdAt: "asc" }] });
      return rows.length ? rows : null;
    },
    seed.projects,
  );
});

export const getExperience = cache(async (): Promise<Experience[]> => {
  const db = getDb();
  if (!db) return seed.experience;
  return fromDb(
    "experience",
    async () => {
      const rows = await db.experience.findMany({ orderBy: [{ order: "asc" }, { createdAt: "asc" }] });
      return rows.length ? rows : null;
    },
    seed.experience,
  );
});

export const getSkills = cache(async (): Promise<Skill[]> => {
  const db = getDb();
  if (!db) return seed.skills;
  return fromDb(
    "skills",
    async () => {
      const rows = await db.skill.findMany({ orderBy: { order: "asc" } });
      return rows.length ? rows : null;
    },
    seed.skills,
  );
});

export const getLikes = cache(async (): Promise<Like[]> => {
  const db = getDb();
  if (!db) return seed.likes;
  return fromDb(
    "likes",
    async () => {
      const rows = await db.like.findMany({ orderBy: { order: "asc" } });
      return rows.length ? rows : null;
    },
    seed.likes,
  );
});

function sortPosts(posts: Post[]): Post[] {
  return [...posts].sort(
    (a, b) => (b.publishedAt?.getTime() ?? 0) - (a.publishedAt?.getTime() ?? 0),
  );
}

/** Published posts, newest first. */
export const getPosts = cache(async (): Promise<Post[]> => {
  const db = getDb();
  const fallback = sortPosts(seed.posts.filter((p) => p.published));
  if (!db) return fallback;
  return fromDb(
    "posts",
    async () => {
      const count = await db.post.count();
      if (count === 0) return null;
      const rows = await db.post.findMany({ where: { published: true } });
      return sortPosts(rows);
    },
    fallback,
  );
});

export async function getProject(slug: string): Promise<Project | undefined> {
  return (await getProjects()).find((p) => p.slug === slug);
}

export async function getPost(slug: string): Promise<Post | undefined> {
  return (await getPosts()).find((p) => p.slug === slug);
}

export async function getSiteContent(): Promise<SiteContent> {
  const [profile, projects, experience, skills, likes, posts] = await Promise.all([
    getProfile(),
    getProjects(),
    getExperience(),
    getSkills(),
    getLikes(),
    getPosts(),
  ]);
  return { profile, projects, experience, skills, likes, posts };
}

export function ageFrom(birthday: string, now = new Date()): number {
  const [y, m, d] = birthday.split("-").map(Number);
  let age = now.getUTCFullYear() - y;
  const beforeBirthday =
    now.getUTCMonth() + 1 < m || (now.getUTCMonth() + 1 === m && now.getUTCDate() < d);
  if (beforeBirthday) age -= 1;
  return age;
}
