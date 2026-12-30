import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { getPosts } from "@/lib/content";

export const revalidate = 3600;
export const metadata: Metadata = { title: "Writing", description: "Notes on the code and business logic of markets." };

export default async function WritingPage() {
  const posts = await getPosts();
  return (
    <div className="mx-auto max-w-2xl px-6 pt-16">
      <Reveal>
        <h1 className="font-heading text-4xl tracking-tight">Writing</h1>
        <p className="mt-2 text-muted-foreground">
          The code and business logic of markets: Solana, perps, DEXs and CEXs, RWAs, prediction markets, stocks and NEPSE.
        </p>
      </Reveal>
      <ul className="mt-8 divide-y divide-border/70">
        {posts.map((p, i) => (
          <li key={p.id}>
            <Reveal delay={i * 60}>
              <Link href={`/writing/${p.slug}`} className="group block py-5">
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="text-lg transition-colors group-hover:text-sun">{p.title}</h2>
                  <time className="shrink-0 text-xs text-muted-foreground">
                    {p.publishedAt?.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })}
                  </time>
                </div>
                {p.summary ? <p className="mt-1 text-sm text-muted-foreground">{p.summary}</p> : null}
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
      {posts.length === 0 && <p className="mt-8 text-muted-foreground">Nothing published yet.</p>}
    </div>
  );
}
