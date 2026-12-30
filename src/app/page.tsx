import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, MapPin } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { ShimmeringText } from "@/components/animate-ui/primitives/texts/shimmering";
import { GradientText } from "@/components/animate-ui/primitives/texts/gradient";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/animate-ui/components/animate/tooltip";
import { AgeTicker } from "@/components/age-ticker";
import { ContributionGraph } from "@/components/contribution-graph";
import { Markdown } from "@/components/markdown";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { SkillsList } from "@/components/skills-list";
import { StillWater } from "@/components/still-water";
import { ageFrom, getSiteContent } from "@/lib/content";

export const revalidate = 3600;

const KIND_LABEL: Record<string, string> = { work: "Work", community: "Community", education: "Education" };

function githubUsername(url: string) {
  return url.replace(/\/+$/, "").split("/").pop() || "kshitijbhusal";
}

function formatDate(d: Date | null) {
  if (!d) return "";
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
}

export default async function Home() {
  const { profile, projects, experience, skills, likes, posts } = await getSiteContent();
  const age = ageFrom(profile.birthday);
  const featured = projects.filter((p) => p.featured);
  const work = experience.filter((e) => e.kind !== "education");
  const education = experience.filter((e) => e.kind === "education");

  return (
    <>
      {/* 1. Hero */}
      <section className="relative -mt-16 overflow-hidden pt-28 pb-14">
        <StillWater />
        <div className="relative mx-auto max-w-2xl px-6">
          <Reveal>
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-sun/60 via-sun-soft/30 to-water/40 blur-md" aria-hidden />
                <Image
                  src={profile.avatarUrl}
                  alt={`${profile.name}'s avatar`}
                  width={72}
                  height={72}
                  priority
                  className="relative size-[72px] rounded-full border border-background object-cover"
                />
              </div>
              <div className="flex flex-col gap-1 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-3.5" /> {profile.location}
                </span>
                <AgeTicker age={age} />
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <h1 className="mt-8 font-heading text-5xl leading-[1.05] tracking-tight sm:text-6xl">
              Hi, I&apos;m {profile.name}
              <span className="block text-3xl text-muted-foreground sm:text-4xl">
                aka{" "}
                <GradientText
                  text={profile.nickname}
                  className="italic"
                  gradient="linear-gradient(90deg, var(--sun) 0%, var(--water) 30%, var(--sun) 55%, var(--water-deep) 80%, var(--sun) 100%)"
                  transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                />
              </span>
            </h1>
          </Reveal>
          <Reveal delay={220}>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground">{profile.tagline}</p>
          </Reveal>
          <Reveal delay={320}>
            <div className="mt-6 flex flex-wrap items-center gap-2 text-sm">
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-primary-foreground transition-opacity hover:opacity-90"
              >
                Say hi <ArrowRight className="size-3.5" />
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-background/60 px-4 py-2 backdrop-blur transition-colors hover:border-sun/60"
              >
                <GithubIcon className="size-3.5" /> GitHub
              </a>
              <span className="ml-1 text-xs text-muted-foreground">
                <ShimmeringText
                  text="currently shipping"
                  duration={2.2}
                  color="var(--muted-foreground)"
                  shimmeringColor="var(--sun)"
                />
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="mx-auto max-w-2xl px-6">
        {/* 2. About */}
        <Section id="about" title="About">
          <div className="mb-5 rounded-2xl border border-sun/30 bg-sun/5 p-4 text-sm leading-relaxed">
            <span className="mr-2 rounded bg-sun/25 px-1.5 py-0.5 font-mono text-[11px] uppercase tracking-wider">tl;dr</span>
            {profile.tldr}
          </div>
          <Markdown className="text-[15px]">{profile.about}</Markdown>
          <div className="mt-5">
            <p className="mb-2 text-xs uppercase tracking-wider text-muted-foreground">I build at</p>
            <div className="flex flex-wrap gap-2">
              {profile.buildsAt.map((b) => (
                <span key={b} className="rounded-full border border-water/30 bg-water/10 px-3 py-1 text-sm">
                  {b}
                </span>
              ))}
            </div>
          </div>
        </Section>

        {/* 3. Projects */}
        <Section
          id="projects"
          title="Projects"
          aside={
            <Link href="/projects" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
              all <ArrowRight className="size-3.5" />
            </Link>
          }
        >
          <div className="grid gap-3 sm:grid-cols-2">
            {featured.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </Section>

        {/* 4. Work */}
        <Section id="work" title="Work">
          <ol className="relative space-y-6 border-l border-border/80 pl-5">
            {work.map((e) => (
              <li key={e.id} className="relative">
                <span className="absolute -left-[25px] top-1.5 size-2 rounded-full bg-sun ring-4 ring-background" aria-hidden />
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <h3 className="font-medium">
                    {e.url ? (
                      <a href={e.url} target="_blank" rel="noreferrer" className="hover:underline">
                        {e.org}
                      </a>
                    ) : (
                      e.org
                    )}
                  </h3>
                  <span className="text-xs text-muted-foreground">{e.period}</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {e.role}
                  <span className="ml-2 text-[11px] uppercase tracking-wider opacity-70">{KIND_LABEL[e.kind] ?? e.kind}</span>
                </p>
                {e.description ? <p className="mt-1 text-sm leading-relaxed">{e.description}</p> : null}
              </li>
            ))}
          </ol>
        </Section>

        {/* 5. Education */}
        {education.length > 0 && (
          <Section id="education" title="Education">
            <ul className="space-y-3">
              {education.map((e) => (
                <li key={e.id} className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <div>
                    <h3 className="font-medium">{e.org}</h3>
                    <p className="text-sm text-muted-foreground">{e.role}</p>
                  </div>
                  <span className="text-xs text-muted-foreground">{e.period}</span>
                </li>
              ))}
            </ul>
          </Section>
        )}

        {/* 6. Skills */}
        <Section id="skills" title="Stack">
          <SkillsList skills={skills} />
        </Section>

        {/* 7. Likes */}
        <Section id="likes" title="Things I like">
          <ul className="flex flex-wrap gap-3">
            {likes.map((l) => (
              <li key={l.id}>
                <Tooltip side="top">
                  <TooltipTrigger asChild>
                    <span className="inline-flex cursor-default items-center gap-2 rounded-2xl border border-border/70 bg-card/60 px-4 py-2.5 text-sm transition-transform hover:-rotate-2 motion-reduce:hover:rotate-0">
                      <span className="text-lg" aria-hidden>
                        {l.emoji}
                      </span>
                      {l.label}
                    </span>
                  </TooltipTrigger>
                  <TooltipContent>{l.note || l.label}</TooltipContent>
                </Tooltip>
              </li>
            ))}
          </ul>
        </Section>

        {/* 8. GitHub */}
        <Section id="github" title="On GitHub">
          <ContributionGraph username={githubUsername(profile.github)} />
        </Section>

        {/* 9. Writing */}
        <Section
          id="writing"
          title="Writing"
          aside={
            <Link href="/writing" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
              all <ArrowRight className="size-3.5" />
            </Link>
          }
        >
          <p className="mb-4 text-sm text-muted-foreground">On the code and business logic of markets.</p>
          {posts.length === 0 ? (
            <p className="text-sm text-muted-foreground">First post is on its way.</p>
          ) : (
            <ul className="divide-y divide-border/70">
              {posts.slice(0, 5).map((p) => (
                <li key={p.id}>
                  <Link href={`/writing/${p.slug}`} className="group flex items-baseline justify-between gap-4 py-3">
                    <span className="transition-colors group-hover:text-sun">{p.title}</span>
                    <span className="shrink-0 text-xs text-muted-foreground">{formatDate(p.publishedAt)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Section>

        {/* 10. Contact */}
        <Section id="contact" title="Get in touch">
          <p className="mb-4 text-[15px] leading-relaxed text-muted-foreground">
            Building something at the edge of AI, money or crypto? Or just want to talk markets over coffee? My inbox is open.
          </p>
          <div className="flex flex-wrap gap-2 text-sm">
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-primary-foreground hover:opacity-90">
              <Mail className="size-3.5" /> {profile.email}
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-border/80 px-4 py-2 hover:border-sun/60">
              <GithubIcon className="size-3.5" /> github.com/{githubUsername(profile.github)}
            </a>
            {profile.x ? (
              <a href={profile.x} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-border/80 px-4 py-2 hover:border-sun/60">
                X <ArrowUpRight className="size-3.5" />
              </a>
            ) : null}
          </div>
        </Section>
      </div>
    </>
  );
}
