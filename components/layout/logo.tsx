import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
}

export function OnboardrMark({ className }: LogoProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={cn("h-6 w-6", className)}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="onboardr-grad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="#818CF8" />
          <stop offset="0.55" stopColor="#E879F9" />
          <stop offset="1" stopColor="#22D3EE" />
        </linearGradient>
        <linearGradient id="onboardr-grad-2" x1="32" y1="0" x2="0" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A5B4FC" stopOpacity="0.95" />
          <stop offset="1" stopColor="#67E8F9" stopOpacity="0.6" />
        </linearGradient>
      </defs>

      {/* outer ring */}
      <circle cx="16" cy="16" r="13" stroke="url(#onboardr-grad)" strokeWidth="1.6" />
      {/* tilted inner ring */}
      <ellipse
        cx="16"
        cy="16"
        rx="13"
        ry="5.5"
        stroke="url(#onboardr-grad-2)"
        strokeWidth="1.2"
        transform="rotate(35 16 16)"
        opacity="0.85"
      />

      {/* core node */}
      <circle cx="16" cy="16" r="2.2" fill="url(#onboardr-grad)" />
      <circle cx="16" cy="16" r="3.6" stroke="url(#onboardr-grad)" strokeWidth="0.8" opacity="0.5" />

      {/* orbiting nodes */}
      <circle cx="29" cy="16" r="1.6" fill="url(#onboardr-grad)" />
      <circle cx="3" cy="16" r="1.6" fill="url(#onboardr-grad)" />
      <circle cx="22.5" cy="5.5" r="1.4" fill="#A5B4FC" />
      <circle cx="9.5" cy="26.5" r="1.4" fill="#67E8F9" />
    </svg>
  );
}

export function OnboardrWordmark({ className }: LogoProps) {
  return (
    <span
      className={cn(
        "font-display text-[15px] font-semibold tracking-tight text-foreground",
        className
      )}
    >
      Onboardr
    </span>
  );
}
