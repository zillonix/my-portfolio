import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: ReactNode;
  className?: string;
}

/** Small, content-agnostic tag for tech stacks and skills. */
export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-border/60 bg-muted/50 px-2.5 py-1 font-mono text-xs font-medium text-muted-foreground",
        "transition-all duration-200 ease-out hover:border-accent/60 hover:text-accent",
        "motion-safe:hover:scale-105",
        className,
      )}
    >
      {children}
    </span>
  );
}
