/**
 * Two-layer cursor spotlight for glass cards.
 *
 * Layer 1 — surface glow (inner fill)
 *   Radial gradient centred at the cursor, lighting up the card interior.
 *
 * Layer 2 — border trace
 *   A tighter, brighter radial gradient that shows through the card's
 *   semi-transparent glass surface to illuminate the border ring from behind.
 *   The card's `transform-gpu` creates a stacking context, so z-index: -1
 *   places this layer behind the card surface but in front of the page — the
 *   glassmorphism `bg-card/60` lets the accent glow bleed through the edges.
 *
 * Both layers:
 *   - opacity-0 by default → group-hover:opacity-100
 *   - Gated behind motion-safe: so reduced-motion users never see them
 *   - pointer-events-none; zero JS overhead — only CSS vars updated by trackSpotlight
 *
 * Parent requirements: `relative group transform-gpu [--mx:50%] [--my:50%]`
 */
export function SpotlightOverlay() {
  return (
    <>
      {/* Layer 1 — inner surface glow */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300
                   [background:radial-gradient(280px_circle_at_var(--mx)_var(--my),hsl(var(--accent)/0.15),transparent_55%)]
                   motion-safe:group-hover:opacity-100"
      />

      {/* Layer 2 — border trace glow (behind the glass surface) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500
                   [background:radial-gradient(180px_circle_at_var(--mx)_var(--my),hsl(var(--accent)/0.6),transparent_60%)]
                   motion-safe:group-hover:opacity-100"
        style={{ zIndex: -1 }}
      />
    </>
  );
}
