import * as React from "react";
import { cn } from "@/lib/utils";

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          "min-h-[132px] w-full rounded-lg border border-graphite/10 bg-pearl/68 px-4 py-3 text-sm text-graphite shadow-sm outline-none backdrop-blur-xl transition placeholder:text-graphite/38 focus:border-emerald/40 focus:ring-4 focus:ring-emerald/10 dark:border-pearl/10 dark:bg-pearl/7 dark:text-pearl dark:placeholder:text-pearl/38",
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
