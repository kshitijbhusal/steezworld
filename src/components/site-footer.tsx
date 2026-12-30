export function SiteFooter() {
  return (
    <footer className="mx-auto w-full max-w-2xl px-6 pb-10 pt-16 text-xs text-muted-foreground">
      <div className="flex items-center justify-between border-t border-border/70 pt-6">
        <span>
          Built with <a className="underline decoration-sun/60 underline-offset-4 hover:text-foreground" href="https://nextjs.org" target="_blank" rel="noreferrer">Next.js</a>
        </span>
        <span className="font-heading italic">still water, warm sun.</span>
      </div>
    </footer>
  );
}
