import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type GlassPanelProps = HTMLAttributes<HTMLDivElement> & {
  tone?: "light" | "dark";
};

export function GlassPanel({
  className,
  tone = "light",
  ...props
}: GlassPanelProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-lg border shadow-glass backdrop-blur-2xl transition duration-300",
        tone === "light" &&
          "border-graphite/10 bg-pearl/68 text-graphite dark:border-pearl/10 dark:bg-pearl/7 dark:text-pearl",
        tone === "dark" &&
          "border-pearl/10 bg-graphite/70 text-pearl shadow-[0_28px_90px_rgba(0,0,0,0.24)]",
        className
      )}
      {...props}
    />
  );
}
