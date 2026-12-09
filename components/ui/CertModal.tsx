"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import type { Certification } from "@/types";

interface CertModalProps {
  cert: Certification | null;
  onClose: () => void;
}

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

const noopSubscribe = () => () => {};

/**
 * Full-screen glassmorphism lightbox for certificate images.
 * Handles both landscape (Cisco, AWS) and portrait (Intern) formats via
 * object-contain inside a flex-centred container.
 * Accessibility: focus trap, Esc to close, overlay click to close,
 * body scroll lock, focus restore.
 */
export function CertModal({ cert, onClose }: CertModalProps) {
  const panelRef          = useRef<HTMLDivElement>(null);
  const previousFocus     = useRef<HTMLElement | null>(null);
  const reduceMotion      = useReducedMotion();
  const isClient          = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const open              = cert !== null;

  /* ── Focus trap, Esc, scroll lock ── */
  useEffect(() => {
    if (!open) return;

    previousFocus.current = document.activeElement as HTMLElement | null;
    const { body } = document;
    const prevOverflow     = body.style.overflow;
    const prevPaddingRight = body.style.paddingRight;
    const scrollbarWidth   = window.innerWidth - document.documentElement.clientWidth;
    body.style.overflow    = "hidden";
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`;

    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>(FOCUSABLE)?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") { e.preventDefault(); onClose(); return; }
      if (e.key !== "Tab") return;
      const nodes = panelRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE);
      if (!nodes?.length) return;
      const list  = Array.from(nodes);
      const first = list[0]!;
      const last  = list[list.length - 1]!;
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      body.style.overflow     = prevOverflow;
      body.style.paddingRight = prevPaddingRight;
      previousFocus.current?.focus();
    };
  }, [open, onClose]);

  if (!isClient) return null;

  return createPortal(
    <AnimatePresence>
      {open && cert ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/75 backdrop-blur-md"
            onClick={onClose}
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            aria-hidden="true"
          />

          {/* Panel */}
          <motion.div
            ref={panelRef}
            className="relative z-10 flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-border/60 bg-card/80 shadow-2xl backdrop-blur-xl"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            {/* Header bar */}
            <div className="flex items-center justify-between gap-4 border-b border-border/40 px-5 py-4">
              <div className="min-w-0">
                <h2
                  id="cert-modal-title"
                  className="truncate font-semibold text-foreground"
                >
                  {cert.name}
                </h2>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {cert.issuer}
                  {cert.year ? ` · ${cert.year}` : ""}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close certificate preview"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border/60 text-muted-foreground transition-colors hover:border-accent/50 hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Certificate image — object-contain handles both orientations */}
            <div className="relative flex max-h-[75vh] min-h-[260px] items-center justify-center bg-black/30 p-4 sm:p-6">
              {cert.certificateImage ? (
                <div className="relative h-full w-full" style={{ minHeight: 240 }}>
                  <Image
                    src={cert.certificateImage}
                    alt={cert.certificateImageAlt ?? cert.name}
                    fill
                    sizes="(min-width: 1024px) 896px, 95vw"
                    className="object-contain"
                    priority
                  />
                </div>
              ) : null}
            </div>

            {/* Footer — description + focus areas if present */}
            {(cert.description ?? cert.focusAreas?.length) ? (
              <div className="border-t border-border/40 px-5 py-4">
                {cert.description ? (
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {cert.description}
                  </p>
                ) : null}
                {cert.focusAreas?.length ? (
                  <ul className="mt-3 space-y-1.5">
                    {cert.focusAreas.map((area) => (
                      <li key={area} className="flex gap-2 text-sm text-muted-foreground">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        />
                        {area}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ) : null}
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
