/**
 * Soft radial glow that follows the cursor inside a card. The parent card must
 * be `relative`, define `--mx`/`--my` defaults, and call `trackSpotlight` on
 * pointer move. Only `opacity` animates; disabled under reduced motion.
 */
export function SpotlightOverlay() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 [background:radial-gradient(360px_circle_at_var(--mx)_var(--my),hsl(var(--accent)_/_0.14),transparent_45%)] motion-safe:group-hover:opacity-100"
    />
  );
}
