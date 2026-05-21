"use client";

import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group/button inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium tracking-[0.01em] transition-all duration-300 will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald/40 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-graphite px-6 py-3 text-pearl shadow-premium hover:-translate-y-0.5 hover:bg-emerald dark:bg-pearl dark:text-graphite dark:hover:bg-champagne",
        secondary:
          "border border-graphite/12 bg-pearl/70 px-6 py-3 text-graphite backdrop-blur-xl hover:-translate-y-0.5 hover:border-emerald/30 hover:bg-pearl dark:border-pearl/12 dark:bg-pearl/8 dark:text-pearl dark:hover:bg-pearl/14",
        ghost:
          "px-4 py-2 text-graphite/78 hover:bg-graphite/5 dark:text-pearl/78 dark:hover:bg-pearl/8",
        icon:
          "size-11 border border-graphite/10 bg-pearl/70 p-0 text-graphite backdrop-blur-xl hover:border-emerald/30 hover:bg-pearl dark:border-pearl/12 dark:bg-pearl/8 dark:text-pearl"
      },
      size: {
        default: "",
        sm: "px-4 py-2 text-xs",
        lg: "px-8 py-4 text-base",
        icon: "size-11 p-0"
      }
    },
    defaultVariants: {
      variant: "primary",
      size: "default"
    }
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
