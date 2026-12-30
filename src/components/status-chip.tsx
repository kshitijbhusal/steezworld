import { cn } from "@/lib/utils";

const styles: Record<string, { label: string; dot: string; ring: string }> = {
  live: { label: "Live", dot: "bg-emerald-500", ring: "text-emerald-700 dark:text-emerald-300 bg-emerald-500/10" },
  building: { label: "Building", dot: "bg-sun", ring: "text-amber-800 dark:text-amber-200 bg-sun/15" },
  paused: { label: "Paused", dot: "bg-muted-foreground", ring: "text-muted-foreground bg-muted" },
  archived: { label: "Archived", dot: "bg-muted-foreground", ring: "text-muted-foreground bg-muted" },
};

export function StatusChip({ status, className }: { status: string; className?: string }) {
  const s = styles[status] ?? styles.building;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium",
        s.ring,
        className,
      )}
    >
      <span className="relative flex size-1.5">
        {status === "live" || status === "building" ? (
          <span className={cn("absolute inline-flex size-full animate-ping rounded-full opacity-60 motion-reduce:hidden", s.dot)} />
        ) : null}
        <span className={cn("relative inline-flex size-1.5 rounded-full", s.dot)} />
      </span>
      {s.label}
    </span>
  );
}
