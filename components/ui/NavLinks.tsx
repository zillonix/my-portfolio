"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "About",        href: "#about" },
  { label: "Projects",     href: "#projects" },
  { label: "Experience",   href: "#experience" },
  { label: "Skills",       href: "#skills" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "Credentials",  href: "#certifications" },
  { label: "Contact",      href: "#contact" },
] as const;

/**
 * Primary nav links with scroll-spy.
 *
 * - md+: horizontal list with animated gradient underline on the active item.
 * - <md: hamburger button that opens a full-width dropdown drawer.
 *         Closes on link click, Escape key, or outside click.
 *         Focus is trapped inside while open (first item gets focus on open).
 */
export function NavLinks() {
  const [active, setActive]   = useState<string | null>(null);
  const [open,   setOpen]     = useState(false);
  const drawerRef             = useRef<HTMLDivElement>(null);
  const triggerRef            = useRef<HTMLButtonElement>(null);

  /* ── Strip #top hash on initial page load ── */
  useEffect(() => {
    if (window.location.hash === "#top") {
      window.history.replaceState(null, "", "/");
    }
  }, []);

  /* ── Scroll-spy ── */
  useEffect(() => {
    const ids      = navItems.map((item) => item.href.slice(1));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const visible  = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else                      visible.delete(entry.target.id);
        }
        setActive(ids.find((id) => visible.has(id)) ?? null);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  /* ── Close drawer on Escape or outside click ── */
  useEffect(() => {
    if (!open) return;

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }
    function onOutside(e: MouseEvent) {
      if (
        drawerRef.current &&
        !drawerRef.current.contains(e.target as Node) &&
        !triggerRef.current?.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onOutside);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onOutside);
    };
  }, [open]);

  /* ── Move focus into drawer when it opens ── */
  useEffect(() => {
    if (open) {
      const first = drawerRef.current?.querySelector<HTMLElement>("a");
      first?.focus();
    }
  }, [open]);

  /* ── Shared link class factory ── */
  function linkClasses(href: string, mobile = false) {
    const isActive = active === href.slice(1);
    return cn(
      "rounded-md transition-colors",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
      mobile
        ? cn(
            "block w-full px-4 py-3 text-sm font-medium",
            isActive
              ? "bg-accent/10 text-accent"
              : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
          )
        : cn(
            "relative text-sm",
            "after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-full after:origin-left after:rounded-full",
            "after:bg-gradient-to-r after:from-cyan-500 after:to-emerald-500",
            "after:transition-transform after:duration-300",
            isActive
              ? "text-foreground after:scale-x-100"
              : "text-muted-foreground after:scale-x-0 hover:text-foreground",
          ),
    );
  }

  return (
    <>
      {/* ── Desktop nav (md+) ── */}
      <ul className="hidden items-center gap-6 md:flex" role="list">
        {navItems.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active === item.href.slice(1) ? "true" : undefined}
              className={linkClasses(item.href)}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>

      {/* ── Mobile hamburger button (< md) ── */}
      <button
        ref={triggerRef}
        type="button"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
        aria-controls="mobile-nav-drawer"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "flex h-9 w-9 items-center justify-center rounded-lg border border-border/60 bg-muted/40 text-muted-foreground md:hidden",
          "transition-colors hover:border-accent/50 hover:text-accent",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        )}
      >
        {open
          ? <X   className="h-4 w-4" aria-hidden="true" />
          : <Menu className="h-4 w-4" aria-hidden="true" />
        }
      </button>

      {/* ── Mobile drawer ── */}
      {open && (
        <div
          id="mobile-nav-drawer"
          ref={drawerRef}
          role="navigation"
          aria-label="Mobile navigation"
          className={cn(
            "absolute left-0 right-0 top-16 z-50 md:hidden",
            "border-b border-border/60 bg-background/95 backdrop-blur-md",
            "shadow-[0_8px_32px_rgba(0,0,0,0.25)]",
          )}
        >
          <ul className="flex flex-col py-2" role="list">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active === item.href.slice(1) ? "true" : undefined}
                  className={linkClasses(item.href, true)}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
