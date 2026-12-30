import type { Metadata } from "next";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { getProjects } from "@/lib/content";

export const revalidate = 3600;
export const metadata: Metadata = { title: "Projects", description: "Things steez is building and has shipped." };

export default async function ProjectsPage() {
  const projects = await getProjects();
  return (
    <div className="mx-auto max-w-2xl px-6 pt-16">
      <Reveal>
        <h1 className="font-heading text-4xl tracking-tight">Projects</h1>
        <p className="mt-2 text-muted-foreground">Small products, shipped in public. Some live, some still taking shape.</p>
      </Reveal>
      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.id} delay={i * 60}>
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
