"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ExperienceType } from "@/types";
import { experience } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightOverlay } from "@/components/ui/SpotlightOverlay";
import { trackSpotlight } from "@/lib/spotlight";
import { cn } from "@/lib/utils";

const typeLabel: Record<ExperienceType, string> = {
  "full-time": "Full-Time",
  internship: "Internship",
  operations: "Operations",
  academic: "Academic",
};

const typePill: Record<ExperienceType, string> = {
  "full-time":
    "border-accent/40 bg-accent/10 text-accent",
  internship:
    "border-emerald-500/40 bg-emerald-500/10 text-emerald-400",
  operations:
    "border-slate-500/40 bg-slate-500/10 text-muted-foreground",
  academic:
    "border-indigo-500/40 bg-indigo-500/10 text-indigo-400",
};

export function ExperienceTimeline() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="experience" className="scroll-mt-20 border-t border-border/50">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          eyebrow="Experience"
          title="Where I've worked"
          description="An IT-first career track: AI automation and web development, followed by LMS/ODL operations, alongside an operations background that built reliability under pressure."
        />

        <ol className="mt-12 space-y-5">
          {experience.map((item, index) => (
            <motion.li
              key={item.id}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.4, delay: reduceMotion ? 0 : index * 0.07 }}
            >
              {/* Glass card with spotlight hover */}
              <div
                onPointerMove={trackSpotlight}
                className={cn(
                  "group relative overflow-hidden rounded-2xl p-4 sm:p-5 [--mx:50%] [--my:50%]",
                  "glass-card",
                  "transition-all duration-300",
                  "hover:border-accent/50 hover:shadow-[0_0_0_1px_hsl(var(--accent)/0.3),0_6px_28px_hsl(var(--accent)/0.08)]",
                )}
              >
                <SpotlightOverlay />

                <div className="relative">
                  {/* Row 1: role + date */}
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-semibold text-foreground sm:text-lg">
                      {item.role}
                    </h3>
                    <span className="font-mono text-xs text-muted-foreground">
                      {item.start} – {item.end}
                    </span>
                  </div>

                  {/* Row 2: org + location + type */}
                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    <span className="text-sm font-medium text-accent">
                      {item.organization}
                    </span>
                    {item.location ? (
                      <span className="text-xs text-muted-foreground">
                        · {item.location}
                      </span>
                    ) : null}
                    <span
                      className={cn(
                        "font-mono rounded-md border px-2 py-0.5 text-xs font-medium",
                        typePill[item.type],
                      )}
                    >
                      {typeLabel[item.type]}
                    </span>
                  </div>

                  {/* Summary */}
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {item.summary}
                  </p>

                  {/* Achievements */}
                  <ul className="mt-3 space-y-1.5">
                    {item.achievements.map((a) => (
                      <li key={a} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" aria-hidden="true" />
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
