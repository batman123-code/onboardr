import * as React from "react";
import { cn } from "@/lib/utils";

interface MarqueeProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  reverse?: boolean;
  pauseOnHover?: boolean;
  speed?: "slow" | "normal" | "fast";
}

export function Marquee({
  children,
  reverse = false,
  pauseOnHover = true,
  speed = "normal",
  className,
  ...rest
}: MarqueeProps) {
  const dur = speed === "slow" ? "60s" : speed === "fast" ? "18s" : "32s";

  return (
    <div
      className={cn("group/marquee mask-fade-x relative overflow-hidden", className)}
      {...rest}
    >
      <div
        className={cn(
          "flex w-max animate-marquee gap-10",
          reverse && "[animation-direction:reverse]",
          pauseOnHover && "group-hover/marquee:[animation-play-state:paused]"
        )}
        style={{ animationDuration: dur }}
      >
        <div className="flex shrink-0 items-center gap-10">{children}</div>
        <div className="flex shrink-0 items-center gap-10" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
