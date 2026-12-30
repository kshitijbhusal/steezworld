export type ProjectStatus = "live" | "building" | "paused" | "archived";
export type ExperienceKind = "work" | "community" | "education";

export type Profile = {
  name: string;
  nickname: string;
  tagline: string;
  location: string;
  birthday: string; // YYYY-MM-DD
  avatarUrl: string;
  tldr: string;
  about: string; // markdown
  buildsAt: string[];
  email: string;
  github: string;
  x: string; // empty = not set
};

export type Project = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
  url: string;
  repoUrl: string;
  status: string;
  tags: string[];
  imageUrl: string;
  featured: boolean;
  order: number;
};

export type Experience = {
  id: string;
  kind: string;
  org: string;
  role: string;
  period: string;
  description: string;
  url: string;
  order: number;
};

export type Skill = { id: string; name: string; category: string; order: number };
export type Like = { id: string; label: string; emoji: string; note: string; order: number };

export type Post = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  content: string;
  coverUrl: string;
  tags: string[];
  published: boolean;
  publishedAt: Date | null;
};

export type SiteContent = {
  profile: Profile;
  projects: Project[];
  experience: Experience[];
  skills: Skill[];
  likes: Like[];
  posts: Post[];
};
