import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  body?: ReactNode;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = "left",
  className
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow ? (
        <p className="text-xs font-medium uppercase tracking-[0.28em] text-emerald/70 dark:text-champagne/70">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="mt-4 font-display text-4xl leading-[0.95] text-graphite dark:text-pearl sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {body ? (
        <div className="mt-6 text-base leading-8 text-graphite/62 dark:text-pearl/62 sm:text-lg">
          {body}
        </div>
      ) : null}
    </div>
  );
}
