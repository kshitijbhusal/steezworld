import { cn } from "@/lib/utils";

/**
 * Hero backdrop: a low sun glowing over still water, with slow rings spreading
 * as if something touched the surface. Pure CSS/SVG, GPU-cheap, and frozen
 * under prefers-reduced-motion (see globals.css).
 */
export function StillWater({ className }: { className?: string }) {
  const rings = [
    { size: 380, delay: "0s", x: "72%", y: "64%" },
    { size: 560, delay: "3s", x: "72%", y: "64%" },
    { size: 760, delay: "6s", x: "72%", y: "64%" },
    { size: 260, delay: "4.5s", x: "88%", y: "40%" },
  ];
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {/* sun glow */}
      <div
        className="sw-sun absolute -top-40 right-[-10%] size-[520px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle at center, color-mix(in oklch, var(--sun) 55%, transparent) 0%, color-mix(in oklch, var(--sun-soft) 25%, transparent) 45%, transparent 70%)",
        }}
      />
      {/* water body: soft horizon band */}
      <div
        className="absolute inset-x-0 bottom-0 h-2/3"
        style={{
          background:
            "linear-gradient(to bottom, transparent 0%, color-mix(in oklch, var(--water) 10%, transparent) 55%, color-mix(in oklch, var(--water-deep) 14%, transparent) 100%)",
        }}
      />
      {/* drifting caustics */}
      <svg className="sw-caustics absolute inset-[-10%] h-[120%] w-[120%] opacity-[0.06] dark:hidden">
        <filter id="sw-caustics-filter">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.045" numOctaves="2" seed="7" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 1  0 0 0 0 0.86  0 0 0 0 0.6  0 0 0 9 -4"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#sw-caustics-filter)" />
      </svg>
      {/* sun glints on the surface */}
      <div className="absolute bottom-[26%] right-[8%] hidden gap-6 lg:flex">
        {[0, 1.4, 2.6, 3.8].map((d) => (
          <span
            key={d}
            className="sw-glint block h-px w-8 rounded-full bg-sun"
            style={{ animationDelay: `${d}s` }}
          />
        ))}
      </div>
      {/* ripples */}
      {rings.map((r) => (
        <span
          key={`${r.size}-${r.delay}`}
          className="sw-ripple"
          style={
            {
              "--size": `${r.size}px`,
              left: r.x,
              top: r.y,
              animationDelay: r.delay,
            } as React.CSSProperties
          }
        />
      ))}
      {/* fade into page */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-background" />
    </div>
  );
}
