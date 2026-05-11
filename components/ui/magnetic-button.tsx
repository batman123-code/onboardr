"use client";

import * as React from "react";
import { useMagnetic } from "@/hooks/use-magnetic";
import { Button, type ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type MagneticButtonProps = ButtonProps & {
  strength?: number;
  radius?: number;
  wrapperClassName?: string;
};

/**
 * Drop-in Button with a magnetic hover wrapper. The Button retains every
 * shadcn variant (variant, size, asChild, className). The magnetic motion is
 * applied to a transparent <span> wrapper so children Slots stay untouched.
 */
export const MagneticButton = React.forwardRef<HTMLButtonElement, MagneticButtonProps>(
  ({ strength = 0.32, radius = 160, wrapperClassName, className, ...rest }, ref) => {
    const wrapperRef = useMagnetic<HTMLSpanElement>({ strength, radius });

    return (
      <span
        ref={wrapperRef as React.Ref<HTMLSpanElement>}
        className={cn("inline-flex will-change-transform", wrapperClassName)}
      >
        <Button ref={ref} className={cn("transition-transform duration-200", className)} {...rest} />
      </span>
    );
  }
);
MagneticButton.displayName = "MagneticButton";
