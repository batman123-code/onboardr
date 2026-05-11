import * as React from "react";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { Spotlight } from "@/components/backgrounds/spotlight";
import { GridBackground } from "@/components/backgrounds/grid-background";

interface PageHeroProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
}

export function PageHero({ eyebrow, title, description, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden pb-12 pt-32 sm:pt-40">
      <GridBackground className="opacity-40" />
      <Spotlight />
      <div className="absolute inset-x-0 -top-40 mx-auto h-80 w-[120%] -rotate-3 rounded-full bg-aurora opacity-60 blur-3xl" />

      <div className="container relative">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
          {eyebrow && (
            <Reveal>
              <Badge variant="cyber" className="uppercase tracking-[0.22em]">
                {eyebrow}
              </Badge>
            </Reveal>
          )}
          <Reveal delay={0.05}>
            <h1 className="font-display text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
              {title}
            </h1>
          </Reveal>
          {description && (
            <Reveal delay={0.1}>
              <p className="max-w-2xl text-balance text-base text-muted-foreground sm:text-lg">
                {description}
              </p>
            </Reveal>
          )}
          {children && <Reveal delay={0.18}>{children}</Reveal>}
        </div>
      </div>
    </section>
  );
}
