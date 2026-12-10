"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  Search,
  User,
  Briefcase,
  Layers,
  BookOpen,
  Award,
  MessageSquare,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { profile } from "@/data/profile";

// ─── Action definitions ───────────────────────────────────────────────────────

type ActionKind = "navigate" | "copy" | "external" | "download";

interface PaletteAction {
  id: string;
  label: string;
  description?: string;
  icon: React.ReactNode;
  kind: ActionKind;
  /** anchor id (without #) for navigate, URL for external/download */
  target?: string;
  group: "Sections" | "Quick Actions";
}

const ACTIONS: PaletteAction[] = [
  // ── Sections ──────────────────────────────────────────────────────────────
  {
    id: "nav-about",
    label: "About",
    description: "Who I am",
    icon: <User className="h-4 w-4" />,
    kind: "navigate",
    target: "about",
    group: "Sections",
  },
  {
    id: "nav-experience",
    label: "Experience",
    description: "Work & internship timeline",
    icon: <Briefcase className="h-4 w-4" />,
    kind: "navigate",
    target: "experience",
    group: "Sections",
  },
  {
    id: "nav-skills",
    label: "Skills",
    description: "Technical stack",
    icon: <Layers className="h-4 w-4" />,
    kind: "navigate",
    target: "skills",
    group: "Sections",
  },
  {
    id: "nav-case-studies",
    label: "Case Studies",
    description: "Research & analysis",
    icon: <BookOpen className="h-4 w-4" />,
    kind: "navigate",
    target: "case-studies",
    group: "Sections",
  },
  {
    id: "nav-credentials",
    label: "Credentials",
    description: "Certifications & training",
    icon: <Award className="h-4 w-4" />,
    kind: "navigate",
    target: "certifications",
    group: "Sections",
  },
  {
    id: "nav-contact",
    label: "Contact",
    description: "Get in touch",
    icon: <MessageSquare className="h-4 w-4" />,
    kind: "navigate",
    target: "contact",
    group: "Sections",
  },
  // ── Quick Actions ─────────────────────────────────────────────────────────
  {
    id: "copy-email",
    label: "Copy Email Address",
    description: profile.email,
    icon: <Copy className="h-4 w-4" />,
    kind: "copy",
    target: profile.email,
    group: "Quick Actions",
  },
  {
    id: "download-cv",
    label: "Download CV",
    description: "PDF resume",
    icon: <Download className="h-4 w-4" />,
    kind: "download",
    target: profile.cvPath,
    group: "Quick Actions",
  },
  {
    id: "open-github",
    label: "Open GitHub",
    description: "github.com/kl2408016855-beep",
    icon: <Github className="h-4 w-4" />,
    kind: "external",
    target: profile.github,
    group: "Quick Actions",
  },
  {
    id: "open-linkedin",
    label: "Open LinkedIn",
    description: "linkedin.com/in/muhammad-zulhusni-irfan…",
    icon: <Linkedin className="h-4 w-4" />,
    kind: "external",
    target: profile.linkedin,
    group: "Quick Actions",
  },
  {
    id: "send-email",
    label: "Send Email",
    description: `mailto:${profile.email}`,
    icon: <Mail className="h-4 w-4" />,
    kind: "external",
    target: `mailto:${profile.email}`,
    group: "Quick Actions",
  },
];

// ─── Focus-trap selector ──────────────────────────────────────────────────────

const FOCUSABLE =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

// ─── Hydration guard (SSR-safe portal) ───────────────────────────────────────

const noopSubscribe = () => () => {};

// ─── Component ────────────────────────────────────────────────────────────────

interface CommandPaletteProps {
  /** Controlled open state lifted to parent so the navbar badge can open it. */
  open: boolean;
  onClose: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const [copied, setCopied] = useState(false);
  const reduceMotion = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isClient = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );

  // ── Filter actions by query ──────────────────────────────────────────────
  const filtered = query.trim()
    ? ACTIONS.filter(
        (a) =>
          a.label.toLowerCase().includes(query.toLowerCase()) ||
          a.description?.toLowerCase().includes(query.toLowerCase()),
      )
    : ACTIONS;

  // ── Clamp cursor when filtered list shrinks ──────────────────────────────
  useEffect(() => {
    setCursor((c) => Math.min(c, Math.max(filtered.length - 1, 0)));
  }, [filtered.length]);

  // ── Focus input on open; reset state on close ───────────────────────────
  useEffect(() => {
    if (open) {
      setQuery("");
      setCursor(0);
      setCopied(false);
      // Defer one tick so the portal element is mounted before focusing.
      setTimeout(() => inputRef.current?.focus(), 0);
    }
  }, [open]);

  // ── Keyboard navigation ──────────────────────────────────────────────────
  const executeAction = useCallback(
    async (action: PaletteAction) => {
      switch (action.kind) {
        case "navigate": {
          onClose();
          // Brief delay so the modal unmounts before scrolling.
          setTimeout(() => {
            const el = document.getElementById(action.target ?? "");
            el?.scrollIntoView({ behavior: reduceMotion ? "instant" : "smooth" });
          }, 80);
          break;
        }
        case "copy": {
          try {
            await navigator.clipboard.writeText(action.target ?? "");
            setCopied(true);
            if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
            copyTimerRef.current = setTimeout(() => {
              setCopied(false);
              onClose();
            }, 1200);
          } catch {
            // fail silently
          }
          break;
        }
        case "external": {
          onClose();
          window.open(action.target, "_blank", "noopener,noreferrer");
          break;
        }
        case "download": {
          onClose();
          const a = document.createElement("a");
          a.href = action.target ?? "";
          a.download = "";
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          break;
        }
      }
    },
    [onClose, reduceMotion],
  );

  useEffect(() => {
    if (!open) return;

    function onKeyDown(e: KeyboardEvent) {
      switch (e.key) {
        case "Escape":
          e.preventDefault();
          onClose();
          break;
        case "ArrowDown":
          e.preventDefault();
          setCursor((c) => (c + 1) % filtered.length);
          break;
        case "ArrowUp":
          e.preventDefault();
          setCursor((c) => (c - 1 + filtered.length) % filtered.length);
          break;
        case "Enter": {
          e.preventDefault();
          const action = filtered[cursor];
          if (action) void executeAction(action);
          break;
        }
        case "Tab": {
          // Keep focus inside the panel.
          const nodes = panelRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE);
          if (!nodes || nodes.length === 0) return;
          const list = Array.from(nodes);
          const first = list[0]!;
          const last = list[list.length - 1]!;
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
          break;
        }
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose, filtered, cursor, executeAction]);

  // ── Scroll active item into view ─────────────────────────────────────────
  useEffect(() => {
    const item = panelRef.current?.querySelector<HTMLElement>(
      `[data-palette-index="${cursor}"]`,
    );
    item?.scrollIntoView({ block: "nearest" });
  }, [cursor]);

  // ── Clean up timer on unmount ─────────────────────────────────────────────
  useEffect(
    () => () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    },
    [],
  );

  // ── Group the filtered list ───────────────────────────────────────────────
  const groups = (["Sections", "Quick Actions"] as const).map((g) => ({
    label: g,
    items: filtered
      .map((a, i) => ({ action: a, index: i }))
      .filter(({ action }) => action.group === g),
  }));

  // ── Motion props ─────────────────────────────────────────────────────────
  const overlayMotion = reduceMotion
    ? {}
    : { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } };

  const panelMotion = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, scale: 0.97, y: -8 },
        animate: { opacity: 1, scale: 1, y: 0 },
        exit: { opacity: 0, scale: 0.97, y: -8 },
      };

  if (!isClient) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[200] flex items-start justify-center px-4 pt-[12vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
            {...overlayMotion}
            transition={{ duration: 0.18 }}
          />

          {/* Panel */}
          <motion.div
            ref={panelRef}
            {...panelMotion}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={cn(
              "relative z-10 w-full max-w-xl overflow-hidden rounded-2xl",
              "border border-border/70 bg-card/95 shadow-[0_24px_64px_rgba(0,0,0,0.6)]",
              "backdrop-blur-md",
            )}
          >
            {/* Search input */}
            <div className="flex items-center gap-3 border-b border-border/60 px-4 py-3.5">
              <Search
                className="h-4 w-4 shrink-0 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                type="text"
                role="combobox"
                aria-expanded="true"
                aria-autocomplete="list"
                aria-controls="palette-listbox"
                placeholder="Search actions…"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setCursor(0);
                }}
                className={cn(
                  "flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground/60",
                  "outline-none",
                )}
              />
              <kbd className="hidden shrink-0 rounded border border-border/60 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:block">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <ul
              id="palette-listbox"
              role="listbox"
              aria-label="Command palette results"
              className="max-h-[min(420px,60vh)] overflow-y-auto py-2"
            >
              {filtered.length === 0 ? (
                <li className="px-4 py-8 text-center text-sm text-muted-foreground">
                  No results for &ldquo;{query}&rdquo;
                </li>
              ) : (
                groups.map(
                  (group) =>
                    group.items.length > 0 && (
                      <li key={group.label} role="presentation">
                        <p className="px-4 pb-1 pt-3 font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/60">
                          {group.label}
                        </p>
                        <ul role="group" aria-label={group.label}>
                          {group.items.map(({ action, index }) => {
                            const isCopyEmail = action.id === "copy-email";
                            const isActive = cursor === index;
                            return (
                              <li
                                key={action.id}
                                role="option"
                                aria-selected={isActive}
                                data-palette-index={index}
                              >
                                <button
                                  type="button"
                                  onMouseEnter={() => setCursor(index)}
                                  onClick={() => void executeAction(action)}
                                  className={cn(
                                    "flex w-full items-center gap-3 px-4 py-2.5 text-left",
                                    "transition-colors duration-100",
                                    "focus:outline-none",
                                    isActive
                                      ? "bg-accent/10 text-foreground"
                                      : "text-muted-foreground hover:bg-muted/50 hover:text-foreground",
                                  )}
                                >
                                  {/* Icon */}
                                  <span
                                    className={cn(
                                      "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border",
                                      isActive
                                        ? "border-accent/40 bg-accent/15 text-accent"
                                        : "border-border/50 bg-muted/40 text-muted-foreground",
                                    )}
                                    aria-hidden="true"
                                  >
                                    {isCopyEmail && copied ? (
                                      <Check className="h-4 w-4 text-emerald-400" />
                                    ) : (
                                      action.icon
                                    )}
                                  </span>

                                  {/* Text */}
                                  <span className="min-w-0 flex-1">
                                    <span className="block truncate text-sm font-medium text-foreground">
                                      {isCopyEmail && copied
                                        ? "Email Copied!"
                                        : action.label}
                                    </span>
                                    {action.description && (
                                      <span className="block truncate font-mono text-[11px] text-muted-foreground/70">
                                        {action.description}
                                      </span>
                                    )}
                                  </span>

                                  {/* Enter hint on active row */}
                                  {isActive && (
                                    <kbd className="shrink-0 rounded border border-border/60 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                                      ↵
                                    </kbd>
                                  )}
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      </li>
                    ),
                )
              )}
            </ul>

            {/* Footer hint */}
            <div className="flex items-center gap-4 border-t border-border/60 px-4 py-2.5">
              <span className="font-mono text-[10px] text-muted-foreground/50">
                <kbd className="rounded border border-border/50 px-1 py-0.5">↑↓</kbd> navigate
              </span>
              <span className="font-mono text-[10px] text-muted-foreground/50">
                <kbd className="rounded border border-border/50 px-1 py-0.5">↵</kbd> select
              </span>
              <span className="font-mono text-[10px] text-muted-foreground/50">
                <kbd className="rounded border border-border/50 px-1 py-0.5">esc</kbd> close
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
