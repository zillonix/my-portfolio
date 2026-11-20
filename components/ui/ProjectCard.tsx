"use client";

import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { SpotlightOverlay } from "@/components/ui/SpotlightOverlay";
import { cn } from "@/lib/utils";
import { trackSpotlight } from "@/lib/spotlight";

interface ProjectCardProps {
  project: Project;
  /** Invoked when the card is activated (opens the detail modal). */
  onOpen: (id: string) => void;
}

const categoryLabel: Record<Project["category"], string> = {
  web: "Web",
  mobile: "Mobile",
  ai: "AI / Logic",
  cloud: "Cloud",
};

/**
 * Clickable project card with a cursor-following spotlight. The modal and open
 * state are owned by the parent section; this component only reports
 * activation.
 */
export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  return (
    <button
      type="button"
      onClick={() => onOpen(project.id)}
      onPointerMove={trackSpotlight}
      aria-haspopup="dialog"
      className={cn(
        "group relative flex h-full transform-gpu flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 text-left [--mx:50%] [--my:50%]",
        "transition-all duration-300 ease-out",
        "hover:border-accent hover:shadow-lg hover:shadow-accent/10",
        "motion-safe:hover:-translate-y-1.5",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
      )}
    >
      <SpotlightOverlay />

      <div className="relative flex flex-1 flex-col">
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-accent">
            {categoryLabel[project.category]}
          </span>
          <ArrowUpRight
            className="h-5 w-5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
            aria-hidden="true"
          />
        </div>

        <h3 className="text-lg font-semibold text-foreground">{project.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
          {project.summary}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.stack.slice(0, 4).map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
          {project.stack.length > 4 ? (
            <Badge>+{project.stack.length - 4}</Badge>
          ) : null}
        </div>
      </div>
    </button>
  );
}
