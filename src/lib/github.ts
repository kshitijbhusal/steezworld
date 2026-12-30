import "server-only";

export type ContributionDay = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };
export type Contributions = { total: number; days: ContributionDay[] };

/**
 * Public contribution calendar via github-contributions-api.jogruber.de (scrapes the public
 * GitHub profile graph, no token needed). Cached for a day; returns null on any failure so
 * the section can degrade gracefully.
 */
export async function getContributions(username: string): Promise<Contributions | null> {
  try {
    const res = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
      { next: { revalidate: 60 * 60 * 24 }, signal: AbortSignal.timeout(8000) },
    );
    if (!res.ok) return null;
    const data = (await res.json()) as {
      total?: Record<string, number>;
      contributions?: ContributionDay[];
    };
    if (!Array.isArray(data.contributions) || data.contributions.length === 0) return null;
    const total =
      data.total?.lastYear ?? data.contributions.reduce((sum, d) => sum + (d.count ?? 0), 0);
    return { total, days: data.contributions };
  } catch {
    return null;
  }
}
