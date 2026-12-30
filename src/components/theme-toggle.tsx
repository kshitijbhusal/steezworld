"use client";

import * as React from "react";
import { ThemeTogglerButton } from "@/components/animate-ui/components/buttons/theme-toggler";

const subscribe = () => () => {};

/** Animate UI theme toggler, rendered only after mount so the icon never mismatches SSR. */
export function ThemeToggle() {
  const mounted = React.useSyncExternalStore(subscribe, () => true, () => false);
  if (!mounted) return <span className="ml-1 inline-block size-8" aria-hidden />;
  return (
    <ThemeTogglerButton
      variant="ghost"
      size="sm"
      modes={["light", "dark"]}
      className="ml-1 rounded-full"
      aria-label="Toggle theme"
    />
  );
}
