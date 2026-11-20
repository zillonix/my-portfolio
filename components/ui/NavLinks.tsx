"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "Contact", href: "#contact" },
] as const;

/**
 * Primary nav links with scroll-spy: an IntersectionObserver marks the section
 * crossing the middle of the viewport as active, and its link gets an animated
 * gradient underline (scaleX transition, GPU-only). State lives here, so only
 * this list re-renders when the active section changes.
 */
export function NavLinks() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const ids = navItems.map((item) => item.href.slice(1));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const visible = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        setActive(ids.find((id) => visible.has(id)) ?? null);
      },
      // Only the band around the vertical middle of the viewport counts.
      { rootMargin: "-45% 0px -50% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <ul className="hidden items-center gap-6 md:flex">
      {navItems.map((item) => {
        const isActive = active === item.href.slice(1);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={isActive ? "true" : undefined}
              className={cn(
                "relative rounded-md text-sm transition-colors hover:text-foreground",
                "after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-full after:origin-left after:rounded-full after:bg-gradient-to-r after:from-cyan-500 after:to-emerald-500 after:transition-transform after:duration-300",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                isActive
                  ? "text-foreground after:scale-x-100"
                  : "text-muted-foreground after:scale-x-0",
              )}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
