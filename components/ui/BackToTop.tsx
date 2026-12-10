"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";

const SCROLL_THRESHOLD = 500;

/**
 * Floating "back to top" button.
 *
 * - Fades in after the user scrolls past SCROLL_THRESHOLD px.
 * - Scrolls to the top of the page (smooth, or instant under reduced-motion).
 * - Positioned bottom-right, offset upward enough to clear the email toast
 *   (which also lives at bottom-6 right-6) when both are visible.
 * - z-40 keeps it below the command palette (z-200) and toast (z-9999).
 */
export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > SCROLL_THRESHOLD);
    }
    // Passive listener — no layout impact.
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "instant" : "smooth" });
  }

  const motionProps = reduceMotion
    ? { initial: {}, animate: {}, exit: {} }
    : {
        initial: { opacity: 0, scale: 0.85 },
        animate: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: 0.85 },
      };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          aria-label="Scroll back to top"
          onClick={scrollToTop}
          {...motionProps}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className={cn(
            // Position — bottom-20 keeps it above the email-copied toast (bottom-6)
            // when both are on screen simultaneously.
            "fixed bottom-20 right-6 z-40",
            "flex h-10 w-10 items-center justify-center rounded-full",
            "border border-border/70 bg-card/90 text-muted-foreground",
            "shadow-[0_4px_16px_rgba(0,0,0,0.4)] backdrop-blur-md",
            "transition-colors duration-200",
            "hover:border-accent/50 hover:text-accent hover:shadow-[0_4px_20px_hsl(var(--accent)/0.2)]",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
            "focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          )}
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
