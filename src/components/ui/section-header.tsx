import * as React from "react";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <div
        className={cn(
          "inline-flex items-center gap-2 font-mono text-xs font-medium tracking-wider uppercase text-accent",
          align === "center" && "justify-center"
        )}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="mt-2.5 font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-[2.125rem]">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-base leading-relaxed text-secondary sm:text-[1.05rem]">
          {description}
        </p>
      ) : null}
    </div>
  );
}
