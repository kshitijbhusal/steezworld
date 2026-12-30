"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Highlight, HighlightItem } from "@/components/animate-ui/primitives/effects/highlight";
import { ThemeToggle } from "@/components/theme-toggle";
import { openCommandMenu } from "@/components/command-menu";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/", label: "home" },
  { href: "/projects", label: "projects" },
  { href: "/writing", label: "writing" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const active =
    nav.find((n) => (n.href === "/" ? pathname === "/" : pathname.startsWith(n.href)))?.href ?? null;

  return (
    <header className="sticky top-0 z-40 w-full">
      <div className="mx-auto mt-3 flex max-w-2xl items-center justify-between gap-2 rounded-full border border-border/60 bg-background/70 px-2 py-1.5 shadow-[0_1px_20px_-12px_var(--sun)] backdrop-blur-md supports-[backdrop-filter]:bg-background/55 mx-4 sm:mx-auto">
        <Link
          href="/"
          className="ml-2 font-heading text-lg italic tracking-tight"
          aria-label="steezworld home"
        >
          steez<span className="text-sun">.</span>
        </Link>
        <nav className="flex items-center">
          <Highlight
            mode="parent"
            hover
            controlledItems
            className="rounded-full bg-accent"
            containerClassName="flex items-center"
            transition={{ type: "spring", stiffness: 350, damping: 35 }}
          >
            {nav.map((n) => (
              <HighlightItem key={n.href} value={n.href} asChild>
                <Link
                  href={n.href}
                  className={cn(
                    "relative z-10 rounded-full px-3 py-1.5 text-sm transition-colors",
                    active === n.href ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {n.label}
                </Link>
              </HighlightItem>
            ))}
          </Highlight>
          <button
            type="button"
            onClick={openCommandMenu}
            className="ml-1 hidden items-center gap-1 rounded-full border border-border/70 px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:text-foreground sm:inline-flex"
            aria-label="Open command menu"
          >
            <kbd className="font-sans">⌘</kbd>
            <kbd className="font-sans">K</kbd>
          </button>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
