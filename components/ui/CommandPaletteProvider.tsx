"use client";

import { useCallback, useEffect, useState } from "react";
import { CommandPalette } from "@/components/ui/CommandPalette";
import { cn } from "@/lib/utils";

/**
 * Mounts the command palette and owns its open/close state.
 *
 * Renders two things:
 *   1. The global `Cmd/Ctrl+K` keyboard listener (always active).
 *   2. The `⌘K` / `Ctrl K` shortcut badge shown in the desktop navbar —
 *      passed as `children` slot so the Server Component header controls
 *      where the badge sits in the layout without becoming a client component.
 *
 * Usage in Header (Server Component):
 *   <CommandPaletteProvider />   ← global listener + palette portal
 *
 * Usage in NavLinks (Client Component):
 *   <CommandPaletteTrigger />    ← the visible badge button
 */
export function CommandPaletteProvider() {
  const [open, setOpen] = useState(false);

  const openPalette = useCallback(() => setOpen(true), []);
  const closePalette = useCallback(() => setOpen(false), []);

  // Global Cmd/Ctrl+K listener.
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Expose the opener on window so the sibling NavLinks badge can call it
  // without prop-drilling through the Server Component tree.
  useEffect(() => {
    (window as Window & { __openCommandPalette?: () => void }).__openCommandPalette =
      openPalette;
    return () => {
      delete (window as Window & { __openCommandPalette?: () => void })
        .__openCommandPalette;
    };
  }, [openPalette]);

  return <CommandPalette open={open} onClose={closePalette} />;
}

/**
 * The ⌘K badge button rendered inside the desktop navbar.
 * Calls window.__openCommandPalette set by CommandPaletteProvider.
 * Must be a client component because it uses onClick.
 */
export function CommandPaletteTrigger() {
  function handleClick() {
    (
      window as Window & { __openCommandPalette?: () => void }
    ).__openCommandPalette?.();
  }

  const isMac =
    typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Open command palette"
      aria-keyshortcuts="Meta+k Control+k"
      className={cn(
        "hidden items-center gap-1.5 md:flex",
        "rounded-lg border border-border/60 bg-muted/40 px-2.5 py-1.5",
        "font-mono text-[11px] font-medium text-muted-foreground",
        "transition-colors duration-150",
        "hover:border-accent/50 hover:text-accent",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
        "focus-visible:ring-offset-2 focus-visible:ring-offset-background",
      )}
    >
      <span aria-hidden="true">{isMac ? "⌘" : "Ctrl"}</span>
      <span aria-hidden="true">K</span>
    </button>
  );
}
