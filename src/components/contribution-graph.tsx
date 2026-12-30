import { getContributions, type ContributionDay } from "@/lib/github";

const LEVEL_BG = [
  "bg-[var(--chart-1)]",
  "bg-[var(--chart-2)]",
  "bg-[var(--chart-3)]",
  "bg-[var(--chart-4)]",
  "bg-[var(--chart-5)]",
];

function toWeeks(days: ContributionDay[]): (ContributionDay | null)[][] {
  if (days.length === 0) return [];
  const firstDow = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  const padded: (ContributionDay | null)[] = [...Array(firstDow).fill(null), ...days];
  const weeks: (ContributionDay | null)[][] = [];
  for (let i = 0; i < padded.length; i += 7) weeks.push(padded.slice(i, i + 7));
  return weeks;
}

function label(d: ContributionDay) {
  const date = new Date(`${d.date}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
  return `${d.count === 0 ? "No" : d.count} contribution${d.count === 1 ? "" : "s"} on ${date}`;
}

export async function ContributionGraph({ username }: { username: string }) {
  const data = await getContributions(username);
  const profileUrl = `https://github.com/${username}`;

  if (!data) {
    return (
      <p className="text-sm text-muted-foreground">
        The contribution graph is resting right now.{" "}
        <a className="underline decoration-sun/60 underline-offset-4" href={profileUrl} target="_blank" rel="noreferrer">
          See it on GitHub
        </a>
        .
      </p>
    );
  }

  const weeks = toWeeks(data.days);
  return (
    <div>
      <div className="pb-2">
        <div
          className="grid gap-[2px] sm:gap-[3px]"
          style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
          role="img"
          aria-label={`${data.total} contributions in the last year`}
        >
          {weeks.map((week, wi) => (
            <div key={wi} className="grid grid-rows-7 gap-[2px] sm:gap-[3px]">
              {week.map((d, di) =>
                d ? (
                  <span
                    key={d.date}
                    title={label(d)}
                    className={`aspect-square w-full rounded-[2px] sm:rounded-[3px] ${LEVEL_BG[d.level] ?? LEVEL_BG[0]}`}
                  />
                ) : (
                  <span key={`pad-${di}`} className="aspect-square w-full" />
                ),
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
        <a href={profileUrl} target="_blank" rel="noreferrer" className="hover:text-foreground">
          {data.total.toLocaleString()} contributions in the last year
        </a>
        <span className="flex items-center gap-1">
          less
          {LEVEL_BG.map((c) => (
            <span key={c} className={`size-[10px] rounded-[3px] ${c}`} />
          ))}
          more
        </span>
      </div>
    </div>
  );
}
