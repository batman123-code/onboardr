import { cn } from "@/lib/utils";

interface GridBackgroundProps {
  className?: string;
  variant?: "lines" | "dots";
  fade?: boolean;
}

export function GridBackground({
  className,
  variant = "lines",
  fade = true,
}: GridBackgroundProps) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0",
        variant === "lines" ? "grid-bg" : "dotted-bg",
        fade && "mask-fade-y",
        className
      )}
    />
  );
}
