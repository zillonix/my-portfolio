"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

/**
 * Thin gradient bar at the top of the viewport that fills with page scroll.
 * Driven by Framer Motion motion values (no React re-renders), animating only
 * `scaleX` on the GPU. Under reduced motion it tracks scroll directly without
 * the spring easing.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const reduceMotion = useReducedMotion();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    mass: 0.3,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-16 z-40 h-0.5 origin-left transform-gpu bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400"
      style={{ scaleX: reduceMotion ? scrollYProgress : smoothProgress }}
    />
  );
}
