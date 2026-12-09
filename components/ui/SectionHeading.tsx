import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  /** Small label above the title — e.g. "Experience". */
  eyebrow?: string;
  /**
   * Optional section index shown in monospace before the eyebrow label.
   * e.g. passing "01" renders "01 // Experience".
   */
  index?: string;
  title: string;
  description?: string;
  className?: string;
  align?: "left" | "center";
}

/** Consistent section title block used across all page sections. */
export function SectionHeading({
  eyebrow,
  index,
  title,
  description,
  className,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {(eyebrow ?? index) ? (
        <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-accent">
          {index ? (
            <span className="font-mono opacity-60">{index}{" //"}</span>
          ) : null}
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          {description}
        </p>
      ) : null}
    </div>
  );
}
