"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type CommonProps = {
  className?: string;
  children: React.ReactNode;
};

type ButtonOnly = CommonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: never;
  };

type AnchorOnly = CommonProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children" | "href"> & {
    href: string;
  };

type GlowButtonProps = ButtonOnly | AnchorOnly;

export const GlowButton = React.forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  GlowButtonProps
>(({ className, children, ...rest }, ref) => {
  const baseClasses =
    "group relative inline-flex h-12 items-center justify-center overflow-hidden rounded-full px-7 text-sm font-medium text-foreground transition active:scale-[0.98] focus-ring";

  const inner = (
    <>
      <span className="absolute inset-0 rounded-full bg-[conic-gradient(from_180deg_at_50%_50%,#6366f1_0deg,#d946ef_140deg,#22d3ee_240deg,#6366f1_360deg)] opacity-90 transition group-hover:opacity-100" />
      <span className="absolute inset-[1.5px] rounded-full bg-[radial-gradient(120%_120%_at_50%_0%,#16182a_0%,#0a0a14_60%)]" />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      <span className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition group-hover:opacity-100 [background:radial-gradient(60%_60%_at_50%_0%,rgba(255,255,255,0.18),transparent)]" />
    </>
  );

  if ("href" in rest && rest.href) {
    return (
      <a
        ref={ref as React.Ref<HTMLAnchorElement>}
        className={cn(baseClasses, className)}
        {...(rest as AnchorOnly)}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      className={cn(baseClasses, className)}
      {...(rest as ButtonOnly)}
    >
      {inner}
    </button>
  );
});
GlowButton.displayName = "GlowButton";
