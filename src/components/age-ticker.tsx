"use client";

import { SlidingNumber } from "@/components/animate-ui/primitives/texts/sliding-number";

export function AgeTicker({ age }: { age: number }) {
  return (
    <span className="inline-flex items-baseline gap-1 tabular-nums">
      <SlidingNumber number={age} fromNumber={0} inView inViewOnce />
      <span>y/o</span>
    </span>
  );
}
