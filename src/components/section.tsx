import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";

export function Section({
  id,
  title,
  aside,
  children,
  className,
}: {
  id?: string;
  title: string;
  aside?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("scroll-mt-24 py-10", className)}>
      <Reveal>
        <div className="mb-5 flex items-baseline justify-between gap-4">
          <h2 className="font-heading text-2xl tracking-tight">{title}</h2>
          {aside}
        </div>
        {children}
      </Reveal>
    </section>
  );
}
