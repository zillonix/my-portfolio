"use client";

import { memo, useEffect, useRef } from "react";

/**
 * FuturisticBackground — obsidian dark base (#090D16) with:
 *   - Dot-matrix grid overlay fading toward edges
 *   - Soft ambient radial glow orbs (cyan + indigo + emerald)
 *   - Orbs drift slowly via CSS keyframe animations
 *   - Respects prefers-reduced-motion (static frame)
 *   - Pauses when tab is hidden
 *   - Zero canvas / JS animation in the main thread — pure CSS compositing
 *
 * In light mode the same structure uses lighter, desaturated glows so text
 * contrast stays WCAG AA compliant.
 */
function OceanWavesBackgroundImpl() {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Pause CSS animations when the tab is hidden to save CPU.
    function onVisibility() {
      const el = wrapperRef.current;
      if (!el) return;
      el.style.animationPlayState = document.hidden ? "paused" : "running";
      // Also target all children with animations
      el.querySelectorAll<HTMLElement>("[data-orb]").forEach((orb) => {
        orb.style.animationPlayState = document.hidden ? "paused" : "running";
      });
    }
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* ── 1. Obsidian base gradient ── */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#090D16] via-[#0C1220] to-[#07090F] dark:from-[#090D16] dark:via-[#0C1220] dark:to-[#07090F] light:from-[#f8fafc] light:via-[#f1f5f9] light:to-[#eef2f7]" />

      {/* Light mode override — clean white base */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#f8fafc] via-[#f1f5f9] to-[#eef2f7] dark:opacity-0 opacity-100" />

      {/* ── 2. Dot-matrix grid overlay ── */}
      <div className="dot-grid absolute inset-0 opacity-40 dark:opacity-30" />

      {/* ── 3. Ambient radial glow orbs ── */}
      {/* Cyan orb — top-left hero area */}
      <div
        data-orb="cyan"
        className="absolute -left-32 -top-32 h-[600px] w-[600px] rounded-full
                   bg-[radial-gradient(circle,rgba(6,182,212,0.22)_0%,transparent_70%)]
                   motion-safe:animate-drift-a"
      />
      {/* Indigo orb — center-right */}
      <div
        data-orb="indigo"
        className="absolute -right-48 top-1/4 h-[700px] w-[700px] rounded-full
                   bg-[radial-gradient(circle,rgba(99,102,241,0.15)_0%,transparent_70%)]
                   motion-safe:animate-drift-b"
      />
      {/* Emerald orb — bottom-left */}
      <div
        data-orb="emerald"
        className="absolute -bottom-48 left-1/4 h-[500px] w-[500px] rounded-full
                   bg-[radial-gradient(circle,rgba(16,185,129,0.12)_0%,transparent_70%)]
                   motion-safe:animate-drift-c"
      />
      {/* Secondary cyan — far right bottom */}
      <div
        data-orb="cyan2"
        className="absolute -bottom-24 -right-24 h-[400px] w-[400px] rounded-full
                   bg-[radial-gradient(circle,rgba(6,182,212,0.10)_0%,transparent_70%)]
                   motion-safe:animate-drift-a"
        style={{ animationDelay: "-8s" }}
      />

      {/* ── 4. Readability veil — keeps text contrast crisp ── */}
      <div className="absolute inset-0 bg-background/40 dark:bg-[#090D16]/50" />
    </div>
  );
}

export const OceanWavesBackground = memo(OceanWavesBackgroundImpl);
