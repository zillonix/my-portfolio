/**
 * Cursor-following radial glow inside a glass card.
 * Parent must be `relative`, declare `[--mx:50%] [--my:50%]`, and call
 * `trackSpotlight` on pointer-move to update --mx / --my.
 */
export function SpotlightOverlay() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300
                 [background:radial-gradient(280px_circle_at_var(--mx)_var(--my),hsl(var(--accent)/0.18),transparent_55%)]
                 motion-safe:group-hover:opacity-100"
    />
  );
}
