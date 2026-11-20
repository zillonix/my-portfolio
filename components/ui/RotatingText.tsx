"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface RotatingTextProps {
  items: readonly string[];
  /** Time each item stays visible, in milliseconds. */
  intervalMs?: number;
  className?: string;
  /** Classes applied to each item (e.g. gradient text). */
  itemClassName?: string;
}

/**
 * Cycles through `items` with a fade/slide transition.
 *
 * - No layout shift: every item is rendered invisibly in the same grid cell,
 *   so the box is always as wide as the longest item.
 * - Screen readers get the full list once via `sr-only`; the animated text is
 *   `aria-hidden` so it isn't re-announced on every change.
 * - Reduced motion: stays on the first item, no interval.
 */
export function RotatingText({
  items,
  intervalMs = 2800,
  className,
  itemClassName,
}: RotatingTextProps) {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || items.length < 2) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % items.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [items.length, intervalMs, reduceMotion]);

  const current = items[index] ?? "";

  return (
    <span className={cn("relative inline-grid", className)}>
      <span className="sr-only">{items.join(", ")}</span>
      {items.map((text) => (
        <span
          key={`sizer-${text}`}
          aria-hidden="true"
          className={cn("invisible justify-self-start [grid-area:1/1]", itemClassName)}
        >
          {text}
        </span>
      ))}
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={current}
          aria-hidden="true"
          className={cn("justify-self-start [grid-area:1/1]", itemClassName)}
          initial={{ opacity: 0, y: "0.35em" }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: "-0.35em" }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          {current}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
