"use client";

import * as React from "react";
import { useReducedMotion } from "motion/react";
import { Blur } from "@/components/animate-ui/primitives/effects/blur";
import { Fade } from "@/components/animate-ui/primitives/effects/fade";

/** Soft "surfacing" reveal: content fades up out of a light blur, like something seen through water. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <Fade inView inViewMargin="-60px" delay={delay} className={className}>
      <Blur inView inViewMargin="-60px" delay={delay} initialBlur={6}>
        {children}
      </Blur>
    </Fade>
  );
}
