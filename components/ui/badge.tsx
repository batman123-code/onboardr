import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors focus-ring",
  {
    variants: {
      variant: {
        default:
          "border-white/10 bg-white/[0.04] text-foreground/80 backdrop-blur",
        outline:
          "border-white/15 text-foreground/70",
        glow: "border-primary/30 bg-primary/10 text-primary-foreground shadow-[0_0_30px_-8px_rgba(99,102,241,0.6)]",
        cyber:
          "border-transparent bg-gradient-to-r from-neural-500/20 via-plasma-500/20 to-cyan-glow/20 text-foreground/90 shadow-inner-glow",
        success:
          "border-emerald-500/30 bg-emerald-500/10 text-emerald-200",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}
