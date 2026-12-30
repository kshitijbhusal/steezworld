import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Markdown } from "@/components/markdown";
import { Reveal } from "@/components/reveal";
import { getPost, getPosts } from "@/lib/content";

export const revalidate = 3600;

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/writing/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  return post ? { title: post.title, description: post.summary } : {};
}

export default async function PostPage({ params }: PageProps<"/writing/[slug]">) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-2xl px-6 pt-16">
      <Reveal>
        <Link href="/writing" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-3.5" /> writing
        </Link>
        <h1 className="mt-6 font-heading text-4xl leading-tight tracking-tight">{post.title}</h1>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <time>
            {post.publishedAt?.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })}
          </time>
          {post.tags.map((t) => (
            <span key={t} className="rounded-md bg-muted px-1.5 py-0.5 text-xs">#{t}</span>
          ))}
        </div>
      </Reveal>
      {post.coverUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={post.coverUrl} alt="" className="mt-8 w-full rounded-2xl border border-border/60" />
      ) : null}
      <Reveal delay={120} className="mt-8">
        <Markdown className="text-[16px] leading-relaxed">{post.content}</Markdown>
      </Reveal>
    </article>
  );
}
