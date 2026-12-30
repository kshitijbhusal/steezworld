"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Skill } from "@/lib/types";

const INITIAL = 10;

export function SkillsList({ skills }: { skills: Skill[] }) {
  const [expanded, setExpanded] = React.useState(false);
  const shown = expanded ? skills : skills.slice(0, INITIAL);
  return (
    <div>
      <ul className="flex flex-wrap gap-2">
        <AnimatePresence initial={false}>
          {shown.map((s, i) => (
            <motion.li
              key={s.id}
              layout
              initial={{ opacity: 0, y: 6, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: 6, filter: "blur(4px)" }}
              transition={{ duration: 0.35, delay: i >= INITIAL ? (i - INITIAL) * 0.03 : 0 }}
              className="rounded-full border border-border/70 bg-card/60 px-3 py-1 text-sm"
            >
              {s.name}
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      {skills.length > INITIAL && (
        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          className="mt-3 text-xs text-muted-foreground underline decoration-sun/60 underline-offset-4 hover:text-foreground"
          aria-expanded={expanded}
        >
          {expanded ? "show less" : `show ${skills.length - INITIAL} more`}
        </button>
      )}
    </div>
  );
}
