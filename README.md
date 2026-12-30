# steezworld

my small space on the internet: [steezworld.xyz](https://steezworld.xyz)

Personal site for **Kshitij Bhusal (steez)**, an indie dev from Kathmandu. One scrolling home page
(hero, about, projects, work, education, stack, likes, GitHub graph, writing, contact), plus
`/projects`, `/projects/[slug]`, `/writing`, `/writing/[slug]`, a ⌘K / Ctrl+K command palette,
light/dark mode, and a password-protected `/admin` to edit everything.

Mood: still water and warm sun. Calm, sunlit palette, a slow ripple + sun-glow hero, and soft
"surfacing" reveals. All motion stops under `prefers-reduced-motion`.

## Stack

- **Next.js 16** (App Router, TypeScript), classic ISR caching (`cacheComponents: false`)
- **Tailwind CSS v4**, **shadcn/ui** (radix-nova) and **[Animate UI](https://animate-ui.com)**
  (theme toggler, sliding number, shimmering + gradient text, fade/blur reveals, highlight, tooltip)
- **Prisma 6 + Neon Postgres** for editable content
- **Vercel Blob** for image uploads
- GitHub heatmap from the public `github-contributions-api.jogruber.de` (cached daily; shows a
  link instead if it fails)

## Content model

All public reads go through `src/lib/content.ts`:

- `DATABASE_URL` set and DB seeded → content comes from Postgres, editable in `/admin`.
- No `DATABASE_URL` (or empty / unreachable DB) → falls back to **`content/seed.ts`**. This is why
  the very first Vercel preview works before any env vars are added.

## Environment variables

See `.env.example`.

| Variable | Needed for | Notes |
| --- | --- | --- |
| `DATABASE_URL` | Editing content | Neon Postgres connection string |
| `ADMIN_PASSWORD` | `/admin` login | At least 16 characters. Compared in constant time |
| `ADMIN_SESSION_SECRET` | `/admin` session | Signs the httpOnly session cookie (HMAC-SHA256, 7 days) |
| `BLOB_READ_WRITE_TOKEN` | Image uploads | Added automatically when you connect a Vercel Blob store |

## Going live on Vercel

1. **Database**: create a Neon project (or Vercel → Storage → Neon). Copy the connection string.
2. **Blob**: Vercel → Storage → Create → Blob, connect it to this project (adds `BLOB_READ_WRITE_TOKEN`).
3. **Env vars**: Vercel → Project → Settings → Environment Variables, add `DATABASE_URL`,
   `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET` (Production + Preview).
   Generate secrets with `openssl rand -base64 48`.
4. **Migrate + seed** from your machine (use Neon's direct, non-pooled URL):
   ```bash
   npm install
   DATABASE_URL="postgresql://..." npx prisma migrate deploy
   DATABASE_URL="postgresql://..." npm run db:seed
   ```
   (Or skip the seed command: sign in to `/admin` and press **Load seed content**.)
5. **Redeploy** so the new env vars take effect. Then sign in at `/admin`.

Edits in `/admin` revalidate the site immediately; otherwise pages refresh hourly.

## Local development

```bash
cp .env.example .env.local   # fill in what you have; everything is optional
npm install
npm run dev
```

Scripts: `npm run build`, `npm run lint`, `npm run db:migrate`, `npm run db:seed`, `npm run db:studio`.

## Admin

- `/admin/login`: one long password (`ADMIN_PASSWORD`), constant-time compare, rate-limited
  (5 tries / 15 min per IP, per server instance) plus a small fixed delay.
- Session: signed, httpOnly, `SameSite=Lax`, `Secure` in production. Every admin page and server
  action re-checks it.
- Edit: profile/hero text, about, avatar upload, projects (CRUD + image), experience/education,
  skills, likes, posts (CRUD, markdown, cover image, draft/published).
- Without `DATABASE_URL`, admin opens read-only and says so.

## Adding more Animate UI components

```bash
npx shadcn@latest add https://animate-ui.com/r/<component-name>.json
# e.g. https://animate-ui.com/r/primitives-texts-sliding-number.json
```

Vendored registry code lives in `src/components/animate-ui` and `src/components/ui`.

## TODO for steez

- [ ] Confirm the FileMarket AI role (seeded as "Operations") in `/admin` → Experience.
- [ ] Add your personal X profile URL in `/admin` → Profile (contact button shows once set).
- [ ] Review the starter Stack list in `/admin` → Skills.
- [ ] Add Koshwise's URL when it has one; add project images.
- [ ] Upload your own avatar (currently your GitHub avatar).
- [ ] Write the real first post (placeholder: "Hello, steezworld").
