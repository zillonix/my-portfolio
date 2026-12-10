import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/profile";

/** Site footer with contact links and copyright. */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <p className="flex items-center gap-2 text-xs text-accent/80">
            <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            Open to Full-Stack Development &amp; AI Automation opportunities · Kuala Lumpur, Malaysia
          </p>
          <p className="text-sm text-muted-foreground">
            © {year} {profile.name}. All rights reserved.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Link
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="rounded-md text-muted-foreground transition-all duration-200 ease-out hover:text-accent motion-safe:hover:scale-125 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <Github className="h-5 w-5" aria-hidden="true" />
          </Link>
          <Link
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="rounded-md text-muted-foreground transition-all duration-200 ease-out hover:text-accent motion-safe:hover:scale-125 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <Linkedin className="h-5 w-5" aria-hidden="true" />
          </Link>
          <Link
            href={`mailto:${profile.email}`}
            aria-label="Send an email"
            className="rounded-md text-muted-foreground transition-all duration-200 ease-out hover:text-accent motion-safe:hover:scale-125 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <Mail className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
