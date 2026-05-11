"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-300 focus-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-glow hover:shadow-glow-lg hover:brightness-110 active:scale-[0.98]",
        secondary:
          "bg-secondary text-secondary-foreground border border-white/10 hover:bg-white/[0.06] hover:border-white/20 active:scale-[0.98]",
        ghost:
          "text-foreground/80 hover:text-foreground hover:bg-white/[0.04] active:scale-[0.98]",
        outline:
          "border border-white/10 bg-transparent text-foreground/90 hover:bg-white/[0.04] hover:border-white/25 active:scale-[0.98]",
        gradient:
          "relative text-primary-foreground shadow-glow hover:shadow-glow-lg active:scale-[0.98] bg-[linear-gradient(110deg,#6366f1,45%,#d946ef,55%,#22d3ee)] bg-[length:200%_100%] animate-shimmer",
        destructive:
          "bg-destructive text-destructive-foreground hover:brightness-110 active:scale-[0.98]",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-9 px-4 text-xs",
        default: "h-11 px-6",
        lg: "h-12 px-7 text-[15px]",
        xl: "h-14 px-8 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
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
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
