import Link from "next/link";
import { Home } from "lucide-react";

/**
 * Custom 404 page — matches the Obsidian dark aesthetic.
 * Rendered as a Server Component (no interactivity needed).
 */
export default function NotFound() {
  return (
    <div className="relative flex min-h-[calc(100dvh-4rem)] flex-col items-center justify-center overflow-hidden px-4 text-center">
      {/* Ambient glow — mirrors the Hero's background treatment */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 -z-10
                   h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full
                   bg-[radial-gradient(circle,rgba(6,182,212,0.12)_0%,transparent_65%)]"
      />

      {/* Status badge */}
      <p className="mb-6 inline-flex items-center rounded-md border border-border/60 bg-muted/40 px-3 py-1.5 font-mono text-xs font-semibold tracking-widest text-muted-foreground backdrop-blur-sm">
        404 // ROUTE NOT FOUND
      </p>

      {/* Headline */}
      <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
        Nothing here.
      </h1>

      {/* Sub-copy */}
      <p className="mt-4 max-w-sm text-base leading-relaxed text-muted-foreground">
        The page you're looking for doesn't exist or has moved. Head back to the
        portfolio.
      </p>

      {/* Return CTA */}
      <Link
        href="/"
        className="mt-10 inline-flex items-center gap-2 rounded-lg border border-transparent
                   bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground
                   shadow-[0_0_20px_hsl(var(--accent)/0.30)]
                   transition-all duration-200
                   hover:opacity-90 hover:shadow-[0_0_28px_hsl(var(--accent)/0.50)]
                   focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent
                   focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <Home className="h-4 w-4" aria-hidden="true" />
        Back to portfolio
      </Link>
    </div>
  );
}
