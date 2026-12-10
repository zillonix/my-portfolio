"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface CopyEmailButtonProps {
  email: string;
}

const TOAST_DURATION_MS = 2500;

/**
 * One-click copy-to-clipboard button.
 *
 * - Button toggles to a green checkmark while the toast is visible.
 * - A floating obsidian-styled toast slides in from the bottom-right and
 *   auto-dismisses after 2.5 s (gated behind AnimatePresence so the exit
 *   animation runs cleanly).
 * - Respects `prefers-reduced-motion`: animations are instant when set.
 */
export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduceMotion = useReducedMotion();

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      // Reset any in-flight timer so repeated clicks restart the countdown.
      if (timerRef.current) clearTimeout(timerRef.current);
      setCopied(true);
      timerRef.current = setTimeout(() => setCopied(false), TOAST_DURATION_MS);
    } catch {
      // Clipboard API unavailable (non-secure context) — fail silently.
    }
  }

  // Clean up on unmount.
  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);

  const toastMotion = reduceMotion
    ? { initial: {}, animate: {}, exit: {} }
    : {
        initial: { opacity: 0, y: 12, scale: 0.96 },
        animate: { opacity: 1, y: 0,  scale: 1 },
        exit:    { opacity: 0, y: 8,  scale: 0.97 },
      };

  return (
    <>
      {/* ── Trigger button ── */}
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? "Email address copied" : "Copy email address"}
        aria-live="polite"
        className={cn(
          "ml-auto flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5",
          "font-mono text-xs font-medium transition-all duration-200",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
          "focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          copied
            ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-400"
            : "border-border/60 bg-muted/40 text-muted-foreground hover:border-accent/50 hover:text-accent",
        )}
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            Copied!
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            Copy
          </>
        )}
      </button>

      {/* ── Floating toast (portal-like fixed position) ── */}
      <AnimatePresence>
        {copied && (
          <motion.div
            key="email-toast"
            role="status"
            aria-live="polite"
            aria-atomic="true"
            {...toastMotion}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className={cn(
              // Position: bottom-right, above mobile nav bars
              "fixed bottom-6 right-6 z-[9999]",
              // Obsidian glass card styling — matches the site's glass-card look
              "flex items-center gap-2.5 rounded-xl",
              "border border-border/70 bg-card/95 shadow-[0_8px_32px_rgba(0,0,0,0.45)]",
              "backdrop-blur-md px-4 py-3",
              "text-sm font-medium text-foreground",
            )}
          >
            <span
              className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/15"
              aria-hidden="true"
            >
              <Check className="h-3 w-3 text-emerald-400" />
            </span>
            <span>
              Email copied to clipboard
            </span>
            {/* Thin accent progress bar drains over TOAST_DURATION_MS */}
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-0 h-[2px] rounded-b-xl bg-accent"
              style={{
                animation: reduceMotion
                  ? "none"
                  : `toast-drain ${TOAST_DURATION_MS}ms linear forwards`,
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
