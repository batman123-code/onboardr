import * as React from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  bordered?: boolean;
}

export function GlassCard({
  className,
  children,
  bordered = true,
  ...rest
}: GlassCardProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-3xl",
        bordered ? "stroke-gradient-border" : "border border-white/[0.06]",
        "glass-strong",
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
