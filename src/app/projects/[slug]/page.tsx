import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { Markdown } from "@/components/markdown";
import { Reveal } from "@/components/reveal";
import { StatusChip } from "@/components/status-chip";
import { getProject, getProjects } from "@/lib/content";

export const revalidate = 3600;

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  return project ? { title: project.title, description: project.summary } : {};
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  return (
    <article className="mx-auto max-w-2xl px-6 pt-16">
      <Reveal>
        <Link href="/projects" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-3.5" /> projects
        </Link>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <h1 className="font-heading text-4xl tracking-tight">{project.title}</h1>
          <StatusChip status={project.status} />
        </div>
        <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{project.summary}</p>
        <div className="mt-5 flex flex-wrap gap-2 text-sm">
          {project.url ? (
            <a href={project.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-primary-foreground hover:opacity-90">
              Visit <ArrowUpRight className="size-3.5" />
            </a>
          ) : null}
          {project.repoUrl ? (
            <a href={project.repoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-border/80 px-4 py-2 hover:border-sun/60">
              <GithubIcon className="size-3.5" /> Source
            </a>
          ) : null}
        </div>
      </Reveal>
      {project.imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={project.imageUrl} alt="" className="mt-8 w-full rounded-2xl border border-border/60" />
      ) : null}
      {project.description ? (
        <Reveal delay={120} className="mt-8">
          <Markdown>{project.description}</Markdown>
        </Reveal>
      ) : null}
      {project.tags.length > 0 && (
        <div className="mt-8 flex flex-wrap gap-1.5">
          {project.tags.map((t) => (
            <span key={t} className="rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground">{t}</span>
          ))}
        </div>
      )}
    </article>
  );
}
