"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { SkillLevel } from "@/types";
import { skillGroups } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightOverlay } from "@/components/ui/SpotlightOverlay";
import { trackSpotlight } from "@/lib/spotlight";
import { cn } from "@/lib/utils";

const levelStyles: Record<SkillLevel, string> = {
  advanced: "bg-accent/15 text-accent border-accent/30",
  intermediate: "bg-muted text-foreground border-border",
  beginner: "bg-muted text-muted-foreground border-border",
};

const levelLabel: Record<SkillLevel, string> = {
  advanced: "Advanced",
  intermediate: "Intermediate",
  beginner: "Beginner",
};

export function Skills() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="skills" className="scroll-mt-20 border-t border-border/50">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          eyebrow="Skills"
          title="Across the stack and the infrastructure"
          description="Grouped by domain — from full-stack web delivery to IT operations and AI automation."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.id}
              onPointerMove={trackSpotlight}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: reduceMotion ? 0 : gi * 0.1 }}
              className={cn(
                "group relative overflow-hidden rounded-2xl p-6 [--mx:50%] [--my:50%]",
                "glass-card",
                "transition-all duration-300",
                "hover:border-accent/50 hover:shadow-[0_0_0_1px_hsl(var(--accent)/0.3),0_6px_28px_hsl(var(--accent)/0.08)]",
              )}
            >
              <SpotlightOverlay />

              <div className="relative">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
                  {group.label}
                </h3>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {group.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-center justify-between gap-3"
                    >
                      <span className="text-sm text-foreground/90">{skill.name}</span>
                      {skill.level !== "advanced" && (
                        <span
                          className={cn(
                            "rounded-md border px-2 py-0.5 font-mono text-xs font-medium",
                            levelStyles[skill.level],
                          )}
                        >
                          {levelLabel[skill.level]}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
