"use client";

import type { MouseEvent } from "react";
import Link from "next/link";

/**
 * Brand logo link. Scrolls to the top of the page smoothly and keeps
 * the URL clean at "/" — no "#top" hash is ever appended.
 * Uses Next.js <Link> to satisfy the no-html-link-for-pages rule while
 * still intercepting the click to control scroll and history directly.
 */
export function BrandLink() {
  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "instant" : "smooth" });
    window.history.replaceState(null, "", "/");
  }

  return (
    <Link
      href="/"
      onClick={handleClick}
      className="rounded-md text-sm font-bold tracking-tight text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      Zulhusni Irfan
    </Link>
  );
}
