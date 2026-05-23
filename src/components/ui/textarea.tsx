import * as React from "react";
import { cn } from "@/lib/utils";

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          "min-h-[132px] w-full rounded-lg border border-charcoal/10 bg-ivory/68 px-4 py-3 text-sm text-charcoal shadow-sm outline-none backdrop-blur-xl transition placeholder:text-charcoal/38 focus:border-gold/40 focus:ring-4 focus:ring-gold/10",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Textarea.displayName = "Textarea";

export { Textarea };
