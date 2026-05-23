import * as React from "react";
import { cn } from "@/lib/utils";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "h-12 w-full rounded-lg border border-charcoal/10 bg-ivory/68 px-4 text-sm text-charcoal shadow-sm outline-none backdrop-blur-xl transition placeholder:text-charcoal/38 focus:border-gold/40 focus:ring-4 focus:ring-gold/10",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
