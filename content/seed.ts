/**
 * Seed content for steezworld.
 *
 * - Used directly by the site when DATABASE_URL is not set (e.g. the first Vercel preview).
 * - Loaded into Postgres by `npm run db:seed` (prisma/seed.ts).
 *
 * Once the database is seeded, edit everything from /admin instead of this file.
 */
import type { SiteContent } from "../src/lib/types";

export const seed: SiteContent = {
  profile: {
    name: "Kshitij",
    nickname: "steez",
    tagline: "Indie dev building small, useful things for the internet, and for Nepal.",
    location: "Kathmandu, Nepal",
    birthday: "2002-08-16",
    avatarUrl: "https://avatars.githubusercontent.com/u/181173540?v=4",
    tldr: "Indie dev from Nepal. I ship small products, read markets for fun, and build where AI, money and crypto meet.",
    about: [
      "I'm Kshitij, mostly **steez** on the internet. I build my own products instead of chasing a job title: tools people can open and use in seconds, and slower, deeper things for Nepal's markets.",
      "",
      "I came to code from business studies, so I care as much about the *why* of a product (who pays, who stays, how money moves) as the code behind it.",
    ].join("\n"),
    buildsAt: ["AI & Robotics", "Investing & Finance", "Blockchain & DeFi"],
    email: "kshitijbhusal64@gmail.com",
    github: "https://github.com/kshitijbhusal",
    x: "", // TODO: add personal X handle in /admin
  },

  projects: [
    {
      id: "seed-khamli",
      slug: "khamli",
      title: "Khamli",
      summary: "Anonymous, no-signup temporary file and text sharing. Drop it, share the link, gone.",
      description: [
        "Khamli is the fastest way to move a file or a snippet between two devices or two people.",
        "",
        "- No account, no sign-up",
        "- Files and text expire on their own",
        "- Works on any device with a browser",
      ].join("\n"),
      url: "https://khamli.com",
      repoUrl: "",
      status: "live",
      tags: ["Next.js", "Storage", "Privacy"],
      imageUrl: "",
      featured: true,
      order: 0,
    },
    {
      id: "seed-meroexams",
      slug: "meroexams",
      title: "MeroExams",
      summary: "A clean portal for Nepali past exam papers, so students stop digging through blurry PDFs.",
      description: "MeroExams collects past papers for Nepali exams in one searchable place.",
      url: "https://meroexams.vercel.app",
      repoUrl: "",
      status: "building",
      tags: ["Next.js", "Postgres", "Education"],
      imageUrl: "",
      featured: true,
      order: 1,
    },
    {
      id: "seed-koshwise",
      slug: "koshwise",
      title: "Koshwise",
      summary: "investing.com for Nepal, starting with mutual funds: NAVs, returns and comparisons in one place.",
      description: "Koshwise makes Nepal's investment products readable, starting with mutual funds.",
      url: "",
      repoUrl: "",
      status: "building",
      tags: ["Finance", "NEPSE", "Data"],
      imageUrl: "",
      featured: true,
      order: 2,
    },
    {
      id: "seed-365minus",
      slug: "365minus",
      title: "365minus",
      summary: "A bot on X that posts the year's progress as a dot calendar, every single day.",
      description: "365minus posts one dot calendar a day: how much of the year is gone, and how much is left.",
      url: "https://x.com/365minus",
      repoUrl: "",
      status: "live",
      tags: ["Bot", "X", "Automation"],
      imageUrl: "",
      featured: true,
      order: 3,
    },
  ],

  experience: [
    {
      id: "seed-filemarket",
      kind: "work",
      org: "FileMarket AI",
      role: "Operations", // TODO: confirm role text in /admin
      period: "2026 - now",
      description: "Robotics, speech and video data collection for AI teams.",
      url: "",
      order: 0,
    },
    {
      id: "seed-superteam",
      kind: "community",
      org: "Superteam Nepal & Colosseum",
      role: "Builder",
      period: "2026",
      description: "Solana community in Nepal, and Colosseum hackathons.",
      url: "",
      order: 1,
    },
    {
      id: "seed-100xdevs",
      kind: "community",
      org: "100xDevs",
      role: "Developer bootcamp",
      period: "2026",
      description: "Full-stack and web3 developer cohort.",
      url: "",
      order: 2,
    },
    {
      id: "seed-tu",
      kind: "education",
      org: "Tribhuvan University",
      role: "Bachelor of Business Studies (BBS)",
      period: "",
      description: "",
      url: "",
      order: 3,
    },
  ],

  skills: [
    // Starter list: edit in /admin.
    "TypeScript", "JavaScript", "React", "Next.js", "Node.js", "Tailwind CSS", "PostgreSQL",
    "Prisma", "Solana", "Vercel", "Git", "Financial analysis", "Market research", "Product",
  ].map((name, order) => ({ id: `seed-skill-${order}`, name, category: "", order })),

  likes: [
    { id: "seed-like-coffee", label: "Coffee", emoji: "☕", note: "", order: 0 },
    { id: "seed-like-music", label: "Making music", emoji: "🎧", note: "", order: 1 },
    { id: "seed-like-boating", label: "Boating", emoji: "🛶", note: "", order: 2 },
    { id: "seed-like-food", label: "Food", emoji: "🍜", note: "", order: 3 },
  ],

  posts: [
    {
      id: "seed-post-hello",
      slug: "hello-steezworld",
      title: "Hello, steezworld",
      summary: "A small space on the internet for the code and business logic of markets.",
      content: [
        "This is my small space on the internet.",
        "",
        "I'll write here about the **code and business logic of markets**: how exchanges match orders, how perps stay pegged, what a DEX actually does, how RWAs and prediction markets work, and what all of it means for NEPSE and Nepal.",
        "",
        "More soon.",
      ].join("\n"),
      coverUrl: "",
      tags: ["markets", "meta"],
      published: true,
      publishedAt: new Date("2026-12-30T00:00:00.000Z"),
    },
  ],
};
