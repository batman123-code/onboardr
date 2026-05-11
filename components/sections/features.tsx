"use client";

import {
  Brain,
  Compass,
  GitPullRequest,
  Layers,
  Network,
  Sparkles,
  Workflow,
  Boxes,
} from "lucide-react";

import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { FlipCard } from "@/components/ui/flip-card";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { TiltCard } from "@/components/ui/tilt-card";

const FEATURES = [
  {
    icon: Brain,
    title: "Whole-codebase reasoning",
    body:
      "Onboardr ingests every file, every reference, every dataflow. The model never bluffs at scope — it answers like a senior who's been here for years.",
    metric: "12.4M tokens",
    sub: "context window",
  },
  {
    icon: Network,
    title: "Live dependency atlas",
    body:
      "A real-time map of services, modules, and call graphs. Hover anything to see who imports it, who owns it, and why it exists.",
    metric: "18,402 edges",
    sub: "indexed in 90s",
  },
  {
    icon: Compass,
    title: "Personalized ramp-up",
    body:
      "Based on a new hire's stack, role, and history, Onboardr generates a multi-week onboarding plan with concrete tickets and reading.",
    metric: "21 days → 4",
    sub: "avg time-to-first-PR",
  },
  {
    icon: GitPullRequest,
    title: "Beginner-friendly PRs",
    body:
      "Find ten genuinely shippable starter tasks ranked by complexity, ownership, and freshness. No more 'fix a typo' theatre.",
    metric: "94%",
    sub: "merged within a week",
  },
  {
    icon: Workflow,
    title: "Architecture replay",
    body:
      "Watch your repo evolve as a cinematic timeline. See the moment the monolith split, when auth was rewritten, when caching landed.",
    metric: "git → motion",
    sub: "no extra setup",
  },
  {
    icon: Sparkles,
    title: "Repo-aware chat",
    body:
      "Ask anything. Onboardr answers with citations, code blocks, file links, and a suggested next action — calm, senior, and trustworthy.",
    metric: "0 hallucinations",
    sub: "grounded answers",
  },
];

export function Features() {
  return (
    <section id="features" className="relative py-32">
      <div className="container">
        <SectionHeading
          eyebrow="Capabilities"
          title={
            <>
              An operating system for{" "}
              <span className="text-gradient">codebase intelligence.</span>
            </>
          }
          description="Six tightly integrated systems, woven into one calm surface. Each one is opinionated, fast, and built to make a new engineer feel senior in week one."
        />

        <div className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 0.06}>
              <SpotlightCard className="h-full p-7">
                <div className="flex items-start justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/[0.06] bg-white/[0.03] text-primary">
                    <f.icon className="h-5 w-5" />
                  </div>
                  <Badge variant="outline" className="font-mono text-[10px] uppercase tracking-[0.18em]">
                    0{i + 1}
                  </Badge>
                </div>

                <h3 className="mt-6 font-display text-lg font-semibold tracking-tight text-foreground">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {f.body}
                </p>

                <div className="mt-6 flex items-baseline justify-between border-t border-white/[0.05] pt-4">
                  <span className="font-display text-2xl font-semibold tracking-tight text-gradient">
                    {f.metric}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                    {f.sub}
                  </span>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          <Reveal>
            <FlipCard
              front={
                <TiltCard className="h-full">
                  <div className="relative h-full bg-[radial-gradient(120%_70%_at_50%_0%,rgba(99,102,241,0.18),transparent_60%)] p-7">
                    <Boxes className="h-6 w-6 text-primary" />
                    <h4 className="mt-4 font-display text-lg font-semibold">
                      Service map
                    </h4>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Hover a service to see callers, latency, and ownership at a glance.
                    </p>
                    <p className="mt-6 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                      flip ↺
                    </p>
                  </div>
                </TiltCard>
              }
              back={
                <div className="flex h-full flex-col justify-between rounded-3xl border border-primary/30 bg-[radial-gradient(120%_70%_at_50%_0%,rgba(217,70,239,0.18),transparent_60%)] p-7">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                      under the hood
                    </p>
                    <p className="mt-3 text-base font-semibold leading-relaxed text-foreground">
                      Static analysis fused with runtime traces produces a live graph
                      that respects feature flags, queues, and async boundaries.
                    </p>
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/60">
                    open visualizer ↗
                  </div>
                </div>
              }
            />
          </Reveal>

          <Reveal delay={0.06}>
            <FlipCard
              front={
                <TiltCard className="h-full">
                  <div className="relative h-full bg-[radial-gradient(120%_70%_at_50%_0%,rgba(217,70,239,0.18),transparent_60%)] p-7">
                    <Layers className="h-6 w-6 text-plasma-300" />
                    <h4 className="mt-4 font-display text-lg font-semibold">
                      Onboarding plan
                    </h4>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Tailored to the stack, role, and historical patterns of past hires.
                    </p>
                    <p className="mt-6 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                      flip ↺
                    </p>
                  </div>
                </TiltCard>
              }
              back={
                <div className="flex h-full flex-col justify-between rounded-3xl border border-primary/30 bg-[radial-gradient(120%_70%_at_50%_0%,rgba(34,211,238,0.18),transparent_60%)] p-7">
                  <ul className="space-y-2.5 text-base font-semibold text-foreground">
                    <li>· Day 1 — read 6 anchor files</li>
                    <li>· Day 3 — ship a starter PR</li>
                    <li>· Week 1 — pair with module owner</li>
                    <li>· Week 2 — write internal RFC</li>
                  </ul>
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/60">
                    customize ↗
                  </div>
                </div>
              }
            />
          </Reveal>

          <Reveal delay={0.12}>
            <FlipCard
              front={
                <TiltCard className="h-full">
                  <div className="relative h-full bg-[radial-gradient(120%_70%_at_50%_0%,rgba(34,211,238,0.18),transparent_60%)] p-7">
                    <Sparkles className="h-6 w-6 text-cyan-300" />
                    <h4 className="mt-4 font-display text-lg font-semibold">
                      Repo chat
                    </h4>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Ground every answer in real code. Cite files. Suggest next moves.
                    </p>
                    <p className="mt-6 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                      flip ↺
                    </p>
                  </div>
                </TiltCard>
              }
              back={
                <div className="flex h-full flex-col justify-between rounded-3xl border border-primary/30 bg-[radial-gradient(120%_70%_at_50%_0%,rgba(99,102,241,0.18),transparent_60%)] p-7">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                      example
                    </p>
                    <p className="mt-3 text-base font-semibold italic leading-relaxed text-foreground">
                      &ldquo;Where does the billing webhook get verified?&rdquo;
                    </p>
                    <p className="mt-3 font-mono text-sm font-semibold leading-relaxed text-foreground">
                      → server/billing/verify.ts:42 — verifyStripeSig()
                    </p>
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/60">
                    try chat ↗
                  </div>
                </div>
              }
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
