import { BrandLink } from "@/components/ui/BrandLink";
import { NavLinks } from "@/components/ui/NavLinks";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { CommandPaletteTrigger } from "@/components/ui/CommandPaletteProvider";

/** Sticky site header with scroll-spy anchor navigation and the theme toggle. */
export function Header() {
  return (
    <header className="relative sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
      >
        <BrandLink />

        {/* Right side: desktop nav links + ⌘K badge + theme toggle + mobile hamburger */}
        <div className="flex items-center gap-2">
          <NavLinks />
          <CommandPaletteTrigger />
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
