import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { StatusChip } from "@/components/status-chip";
import type { Project } from "@/lib/types";

function hostOf(url: string) {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-border/70 bg-card/60 p-5 transition-all duration-500 hover:-translate-y-0.5 hover:border-sun/50 hover:shadow-[0_18px_40px_-28px_var(--sun)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      {/* sunlight sweeping across water on hover */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-x-1/2 -top-1/2 h-full rotate-12 bg-gradient-to-r from-transparent via-sun/10 to-transparent opacity-0 transition-all duration-1000 group-hover:translate-x-1/3 group-hover:opacity-100 motion-reduce:hidden"
      />
      {project.imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={project.imageUrl}
          alt=""
          className="mb-4 aspect-[16/9] w-full rounded-xl border border-border/60 object-cover"
          loading="lazy"
        />
      ) : null}
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-base font-medium">
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0">
            {project.title}
          </Link>
        </h3>
        <StatusChip status={project.status} />
      </div>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
      <div className="mt-4 flex items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {project.tags.slice(0, 3).map((t) => (
            <span key={t} className="rounded-md bg-muted px-1.5 py-0.5 text-[11px] text-muted-foreground">
              {t}
            </span>
          ))}
        </div>
        {project.url ? (
          <a
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className="relative z-10 inline-flex shrink-0 items-center gap-0.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            {hostOf(project.url)}
            <ArrowUpRight className="size-3 transition-transform group-hover:-translate-y-px group-hover:translate-x-px" />
          </a>
        ) : null}
      </div>
    </div>
  );
}
