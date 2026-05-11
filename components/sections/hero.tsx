"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Github, Star } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { GlowButton } from "@/components/ui/glow-button";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { Reveal } from "@/components/ui/reveal";
import { NeuralBackground } from "@/components/backgrounds/neural-background";
import { AuroraBackground } from "@/components/backgrounds/aurora-background";
import { GridBackground } from "@/components/backgrounds/grid-background";
import { OrbitalRings } from "@/components/backgrounds/orbital-rings";
import { Spotlight } from "@/components/backgrounds/spotlight";

const STATS = [
  { value: "98.4%", label: "engineer ramp-up · faster" },
  { value: "<2 min", label: "first signal · indexed repo" },
  { value: "12.4M", label: "tokens · whole-codebase reasoning" },
];

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-32 pt-32">
      <AuroraBackground />
      <NeuralBackground className="opacity-50 mask-fade-y" />
      <GridBackground className="opacity-30" />
      <OrbitalRings className="opacity-50" />
      <Spotlight />

      <div className="container relative">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-8 text-center">
          <Reveal>
            <Badge variant="cyber" className="px-3.5 py-1.5 text-[11px]">
              <Sparkles className="h-3 w-3" />
              <span className="text-foreground/90">
                Onboardr v0.42 · whole-codebase reasoning
              </span>
              <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-emerald-400/15 px-1.5 py-0.5 text-[10px] text-emerald-200">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-70" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                live
              </span>
            </Badge>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="font-display text-balance text-[clamp(2.6rem,7vw,5.6rem)] font-semibold leading-[1.02] tracking-tight">
              Your codebase <br className="hidden sm:block" />
              <span className="text-gradient">finally explains itself.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="max-w-2xl text-balance text-lg text-muted-foreground sm:text-xl">
              AI-powered onboarding for massive repositories using whole-codebase
              reasoning. Map architecture, generate ramp-up flows, and ship
              meaningful PRs on day one.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="flex flex-col items-center gap-3 sm:flex-row">
              <MagneticButton asChild size="xl" variant="default" className="shadow-glow-lg">
                <Link href="/demo">
                  <Sparkles className="h-4 w-4" />
                  Launch the demo
                  <ArrowRight className="h-4 w-4 transition" />
                </Link>
              </MagneticButton>

              <GlowButton href="#features">
                <Github className="h-4 w-4" />
                View on GitHub
                <span className="ml-1 inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px]">
                  <Star className="h-2.5 w-2.5" /> 8.4k
                </span>
              </GlowButton>
            </div>
          </Reveal>

          <Reveal delay={0.26}>
            <p className="text-xs uppercase tracking-[0.32em] text-muted-foreground">
              trusted by engineers from
            </p>
          </Reveal>

          <Reveal delay={0.32}>
            <CompanyMarquee />
          </Reveal>
        </div>

        <Reveal delay={0.4} className="mt-20">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-5">
            {STATS.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.06] bg-card/30 p-5 backdrop-blur-xl"
              >
                <div className="absolute inset-px rounded-[14px] bg-[radial-gradient(120%_60%_at_50%_0%,rgba(99,102,241,0.12),transparent_70%)] opacity-0 transition group-hover:opacity-100" />
                <div className="relative flex items-baseline justify-between">
                  <span className="font-display text-3xl font-semibold tracking-tight text-gradient sm:text-4xl">
                    {s.value}
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-muted-foreground">
                    {String(i + 1).padStart(2, "0")} ▸
                  </span>
                </div>
                <p className="relative mt-2 text-sm text-muted-foreground">
                  {s.label}
                </p>
              </motion.div>
            ))}
          </div>
        </Reveal>
      </div>

      <div aria-hidden className="sr-only">
        floating preview card
      </div>
      <FloatingHeroPreview />
    </section>
  );
}

const COMPANIES = [
  "Vercel",
  "Stripe",
  "Linear",
  "Anthropic",
  "Notion",
  "Figma",
  "Airbnb",
  "Datadog",
];

function CompanyMarquee() {
  return (
    <div className="mask-fade-x relative w-full max-w-3xl overflow-hidden">
      <div
        className="flex w-max items-center gap-12 animate-marquee"
        style={{ animationDuration: "32s" }}
      >
        {[...COMPANIES, ...COMPANIES].map((c, i) => (
          <span
            key={c + i}
            className="font-display text-base font-medium tracking-tight text-foreground/45 transition hover:text-foreground"
          >
            {c}
          </span>
        ))}
      </div>
    </div>
  );
}

function FloatingHeroPreview() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60, rotate: -3 }}
      animate={{ opacity: 1, y: 0, rotate: -2 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.6 }}
      className="pointer-events-none absolute -bottom-20 left-1/2 z-0 hidden w-[920px] -translate-x-1/2 select-none lg:block"
    >
      <div className="relative">
        <div className="absolute -inset-6 rounded-[28px] bg-aurora opacity-50 blur-3xl" />
        <div className="relative overflow-hidden rounded-3xl border border-white/[0.06] bg-card/40 backdrop-blur-2xl shadow-[0_60px_120px_-40px_rgba(99,102,241,0.45)]">
          <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
            <span className="ml-3 font-mono text-[11px] text-muted-foreground">
              ~/repos/acme · onboarding · live session
            </span>
          </div>
          <div className="grid grid-cols-12 gap-0">
            <div className="col-span-3 border-r border-white/[0.04] p-4 font-mono text-[11px] text-muted-foreground">
              <div className="space-y-1.5">
                <div className="text-foreground">▸ src</div>
                <div className="pl-3">app/</div>
                <div className="pl-3">server/</div>
                <div className="pl-3 text-primary">orchestrator.ts</div>
                <div className="pl-3">workers/</div>
                <div className="pl-3">lib/</div>
                <div className="text-foreground">▸ infra</div>
                <div className="pl-3">terraform/</div>
                <div className="pl-3">docker/</div>
              </div>
            </div>
            <div className="col-span-6 p-5 font-mono text-[12px] leading-relaxed">
              <div className="text-muted-foreground">{`// orchestrator.ts`}</div>
              <div>
                <span className="text-fuchsia-300">import</span>{" "}
                <span className="text-emerald-300">{"{ Repo }"}</span>{" "}
                <span className="text-fuchsia-300">from</span>{" "}
                <span className="text-amber-200">"@/lib/repo"</span>;
              </div>
              <div>
                <span className="text-fuchsia-300">export async function</span>{" "}
                <span className="text-sky-300">explain</span>(repo:{" "}
                <span className="text-emerald-300">Repo</span>) {`{`}
              </div>
              <div className="pl-4">
                <span className="text-muted-foreground">{`// AI maps deps + symbols`}</span>
              </div>
              <div className="pl-4">
                <span className="text-fuchsia-300">const</span> graph{" "}
                <span className="text-foreground/60">=</span>{" "}
                <span className="text-fuchsia-300">await</span>{" "}
                <span className="text-sky-300">onboardr</span>.<span className="text-emerald-300">index</span>(repo);
              </div>
              <div className="pl-4">
                <span className="text-fuchsia-300">return</span>{" "}
                <span className="text-sky-300">onboardr</span>.<span className="text-emerald-300">plan</span>(graph);
              </div>
              <div>{`}`}</div>
            </div>
            <div className="col-span-3 border-l border-white/[0.04] p-4 text-[11px]">
              <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                Onboardr · agent
              </div>
              <div className="mt-3 space-y-2">
                <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5 text-foreground/85">
                  Indexed 12,402 files. Detected 4 services.
                </div>
                <div className="rounded-lg border border-primary/30 bg-primary/10 p-2.5 text-primary-foreground/95">
                  Suggested ramp-up: <span className="text-foreground">orchestrator.ts</span>.
                  Open file?
                </div>
                <div className="flex gap-1">
                  <span className="inline-flex h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
                  <span className="inline-flex h-1.5 w-1.5 animate-pulse rounded-full bg-primary [animation-delay:120ms]" />
                  <span className="inline-flex h-1.5 w-1.5 animate-pulse rounded-full bg-primary [animation-delay:240ms]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
