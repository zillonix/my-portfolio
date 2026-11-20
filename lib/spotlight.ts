import type { PointerEvent } from "react";

/**
 * Pointer handler for the card spotlight effect. Writes the cursor position
 * (relative to the card) into the `--mx` / `--my` CSS custom properties, which
 * the SpotlightOverlay gradient reads. No React state, so no re-renders.
 */
export function trackSpotlight(e: PointerEvent<HTMLElement>): void {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  el.style.setProperty("--my", `${e.clientY - rect.top}px`);
}
