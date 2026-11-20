"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Delay before the reveal starts, in seconds. */
  delay?: number;
}

/**
 * Fades and slides its children up the first time they scroll into view.
 *
 * The `initial` state is identical on server and client (so no hydration
 * mismatch); only the transition changes under reduced motion, where the
 * content appears instantly with no movement.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={
        reduceMotion ? { duration: 0 } : { duration: 0.6, ease: "easeOut", delay }
      }
    >
      {children}
    </motion.div>
  );
}
