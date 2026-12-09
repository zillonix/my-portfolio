"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Terminal, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface Prompt {
  id: string;
  label: string;
  /** Displayed line-by-line in the terminal output */
  lines: string[];
}

const PROMPTS: Prompt[] = [
  {
    id: "ai-automation",
    label: "AI & Make.com Automations",
    lines: [
      "> Capability: AI Workflow Automation",
      "",
      "  I design end-to-end automations with Make.com,",
      "  wiring webhooks, LLMs, and multi-app APIs to",
      "  eliminate manual tasks and speed up reporting.",
      "",
      "  Stack: Make.com · Webhooks · REST APIs · LLMs",
      "  Outcome: Repeatable, zero-touch pipelines.",
    ],
  },
  {
    id: "fullstack-wordpress",
    label: "Full-Stack & WordPress",
    lines: [
      "> Capability: Full-Stack & WordPress Development",
      "",
      "  I build production systems with Laravel/PHP,",
      "  TypeScript/Next.js, and WordPress — from DB",
      "  schema to responsive UI to plugin hardening.",
      "",
      "  Stack: Laravel · PHP · Next.js · WordPress · MySQL",
      "  Outcome: Fast, secure, maintainable web platforms.",
    ],
  },
  {
    id: "it-ops",
    label: "IT Ops & Infrastructure",
    lines: [
      "> Capability: IT Operations & Infrastructure",
      "",
      "  I manage Moodle LMS, Microsoft 365, and Google",
      "  Workspace, support networking (CCNA), administer",
      "  servers, and troubleshoot cross-platform issues.",
      "",
      "  Stack: Moodle · M365 · CCNA · Server Admin",
      "  Outcome: Reliable, well-maintained IT environments.",
    ],
  },
  {
    id: "ai-logic",
    label: "AI & Logic Systems",
    lines: [
      "> Capability: AI & Logic Programming",
      "",
      "  I apply Prolog-based knowledge engineering and",
      "  constraint satisfaction to build expert systems",
      "  that reason over structured domain knowledge.",
      "",
      "  Stack: SWI-Prolog · CSP · Knowledge Engineering",
      "  Outcome: Explainable, deterministic AI reasoning.",
    ],
  },
];

/** Renders one line of terminal output with an optional typewriter effect. */
function TerminalLine({
  text,
  delay,
  reduceMotion,
}: {
  text: string;
  delay: number;
  reduceMotion: boolean;
}) {
  const [visible, setVisible] = useState(reduceMotion);

  useEffect(() => {
    if (reduceMotion) return;
    const id = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(id);
  }, [delay, reduceMotion]);

  if (!visible) return null;

  const isCommand = text.startsWith(">");
  const isEmpty = text.trim() === "";

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.15 }}
      className={cn(
        "font-mono text-xs sm:text-sm leading-relaxed",
        isEmpty && "h-2",
        isCommand
          ? "text-accent font-semibold"
          : text.startsWith("  Stack:") || text.startsWith("  Outcome:")
            ? "text-emerald-400 dark:text-emerald-400"
            : "text-muted-foreground",
      )}
    >
      {text}
    </motion.div>
  );
}

export function AiQuickAsk() {
  const [active, setActive] = useState<string | null>(null);
  const [key, setKey] = useState(0); // remount lines on new selection
  const outputRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion() ?? false;

  const activePrompt = PROMPTS.find((p) => p.id === active) ?? null;

  function select(id: string) {
    if (active === id) {
      setActive(null);
    } else {
      setActive(id);
      setKey((k) => k + 1);
      // Scroll the output into view on mobile after a tick
      setTimeout(() => {
        outputRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }, 80);
    }
  }

  // Per-line reveal delay: 60ms per line, skipped under reduced motion
  const LINE_DELAY_MS = reduceMotion ? 0 : 60;

  return (
    <section
      aria-label="AI Quick-Ask — explore capabilities"
      className="mx-auto max-w-6xl px-4 pb-8 pt-0 sm:px-6 lg:px-8"
    >
      <div
        className={cn(
          "overflow-hidden rounded-2xl glass-card",
          "shadow-[0_0_0_1px_hsl(var(--accent)/0.2),0_8px_32px_hsl(var(--accent)/0.06)]",
        )}
      >
        {/* Terminal title bar */}
        <div className="flex items-center gap-3 border-b border-border/60 bg-muted/30 px-4 py-3">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-red-500/70" />
            <span className="h-3 w-3 rounded-full bg-yellow-500/70" />
            <span className="h-3 w-3 rounded-full bg-green-500/70" />
          </div>
          <Terminal className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          <span className="font-mono text-xs text-muted-foreground tracking-widest">
            zulhusni@portfolio:~$ ask --capability
          </span>
        </div>

        <div className="p-4 sm:p-6">
          {/* Prompt buttons */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Select a capability">
            {PROMPTS.map((prompt) => (
              <button
                key={prompt.id}
                type="button"
                onClick={() => select(prompt.id)}
                aria-pressed={active === prompt.id}
                className={cn(
                  "flex items-center gap-1.5 rounded-lg border px-3 py-1.5",
                  "font-mono text-xs font-medium transition-all duration-200",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  active === prompt.id
                    ? "border-accent/60 bg-accent/15 text-accent shadow-[0_0_12px_hsl(var(--accent)/0.2)]"
                    : "border-border/60 bg-muted/40 text-muted-foreground hover:border-accent/40 hover:text-accent",
                )}
              >
                <ChevronRight
                  className={cn(
                    "h-3 w-3 transition-transform duration-200",
                    active === prompt.id && "rotate-90",
                  )}
                  aria-hidden="true"
                />
                {prompt.label}
              </button>
            ))}
          </div>

          {/* Output window */}
          <AnimatePresence mode="wait">
            {activePrompt ? (
              <motion.div
                key={`${activePrompt.id}-${key}`}
                ref={outputRef}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.25, ease: "easeOut" }}
                className="overflow-hidden"
                role="region"
                aria-label={`Output for ${activePrompt.label}`}
                aria-live="polite"
              >
                <div className="mt-4 rounded-xl border border-border/40 bg-background/60 p-4 sm:p-5">
                  {activePrompt.lines.map((line, i) => (
                    <TerminalLine
                      key={`${key}-${i}`}
                      text={line}
                      delay={i * LINE_DELAY_MS}
                      reduceMotion={reduceMotion}
                    />
                  ))}
                  {/* Blinking cursor at the end */}
                  <div className="mt-1 flex items-center gap-1">
                    <span className="font-mono text-xs text-accent opacity-60">$</span>
                    <span
                      aria-hidden="true"
                      className="inline-block h-3.5 w-2 bg-accent/70 cursor-blink"
                    />
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="mt-4 rounded-xl border border-border/40 bg-background/60 p-4 sm:p-5"
                aria-hidden="true"
              >
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-muted-foreground/50">
                    Select a prompt above to explore a capability area...
                  </span>
                  <span className="inline-block h-3.5 w-2 bg-muted-foreground/30 cursor-blink" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
