"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  ArrowUpRight,
  FileText,
  FolderGit2,
  Home,
  Mail,
  Moon,
  NotebookPen,
  Sun,
  User,
} from "lucide-react";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";

export type CommandMenuData = {
  projects: { slug: string; title: string }[];
  posts: { slug: string; title: string }[];
  links: { label: string; href: string }[];
};

const OPEN_EVENT = "steezworld:open-command";

export function openCommandMenu() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function CommandMenu({ data }: { data: CommandMenuData }) {
  const [open, setOpen] = React.useState(false);
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_EVENT, onOpen);
    };
  }, []);

  const run = (fn: () => void) => {
    setOpen(false);
    fn();
  };
  const go = (href: string) => run(() => router.push(href));
  const ext = (href: string) => run(() => window.open(href, "_blank", "noopener,noreferrer"));

  return (
    <CommandDialog open={open} onOpenChange={setOpen} title="Navigate" description="Jump anywhere on steezworld">
      <Command>
        <CommandInput placeholder="Where to?" />
        <CommandList>
          <CommandEmpty>Nothing here. Still water.</CommandEmpty>
          <CommandGroup heading="Pages">
            <CommandItem onSelect={() => go("/")}>
              <Home /> Home
            </CommandItem>
            <CommandItem onSelect={() => go("/#about")}>
              <User /> About
            </CommandItem>
            <CommandItem onSelect={() => go("/projects")}>
              <FolderGit2 /> Projects
            </CommandItem>
            <CommandItem onSelect={() => go("/writing")}>
              <NotebookPen /> Writing
            </CommandItem>
            <CommandItem onSelect={() => go("/#contact")}>
              <Mail /> Get in touch
            </CommandItem>
          </CommandGroup>
          {data.projects.length > 0 && (
            <CommandGroup heading="Projects">
              {data.projects.map((p) => (
                <CommandItem key={p.slug} value={`project ${p.title}`} onSelect={() => go(`/projects/${p.slug}`)}>
                  <FolderGit2 /> {p.title}
                </CommandItem>
              ))}
            </CommandGroup>
          )}
          {data.posts.length > 0 && (
            <CommandGroup heading="Writing">
              {data.posts.map((p) => (
                <CommandItem key={p.slug} value={`post ${p.title}`} onSelect={() => go(`/writing/${p.slug}`)}>
                  <FileText /> {p.title}
                </CommandItem>
              ))}
            </CommandGroup>
          )}
          <CommandSeparator />
          <CommandGroup heading="Elsewhere">
            {data.links.map((l) => (
              <CommandItem key={l.href} onSelect={() => ext(l.href)}>
                <ArrowUpRight /> {l.label}
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandGroup heading="Theme">
            <CommandItem
              onSelect={() => run(() => setTheme(resolvedTheme === "dark" ? "light" : "dark"))}
            >
              {resolvedTheme === "dark" ? <Sun /> : <Moon />}
              Switch to {resolvedTheme === "dark" ? "light" : "dark"}
              <CommandShortcut>T</CommandShortcut>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </CommandDialog>
  );
}
