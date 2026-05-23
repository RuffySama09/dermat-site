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
          "border-charcoal/10 bg-ivory/68 text-charcoal",
        tone === "dark" &&
          "border-gold/10 bg-charcoal/70 text-ivory shadow-[0_28px_90px_rgba(0,0,0,0.24)]",
        className
      )}
      {...props}
    />
  );
}
